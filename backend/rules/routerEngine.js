/**
 * SC FINANCE NAVIGATOR - CHANNEL PARTNER ROUTER ENGINE
 * 
 * ROUTING ARCHITECTURE:
 * USER LOCATION -> SELECTED SCHEME -> CHECK SCHEME AUTHORIZATION ->
 * CHECK PARTNER STATUS/AVAILABILITY -> CHECK LOCATION/SERVICE AREA ->
 * CALCULATE DISTANCE (Haversine) -> RANK & SHOW SUITABLE CHANNEL PARTNERS.
 * 
 * Rule: A partner that is close but NOT authorized for the selected scheme 
 * will NOT be recommended as an eligible route.
 */

// Earth radius in kilometers
const EARTH_RADIUS_KM = 6371;

function haversineDistance(lat1, lon1, lat2, lon2) {
  const toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(EARTH_RADIUS_KM * c * 10) / 10;
}

function routeChannelPartners({ userLocation, schemeId, allPartners, filterType = 'ALL', maxDistanceKm = 500 }) {
  const userLat = Number(userLocation?.lat) || 28.6139; // Default New Delhi coordinates
  const userLng = Number(userLocation?.lng) || 77.2090;
  const userState = (userLocation?.state || '').toLowerCase();
  const userDistrict = (userLocation?.district || '').toLowerCase();

  const evaluatedPartners = allPartners.map(partner => {
    // 1. Authorization Verification for the selected scheme
    const isAuthorized = Array.isArray(partner.authorizedSchemes) &&
      (partner.authorizedSchemes.includes('*') || partner.authorizedSchemes.includes(schemeId));

    // 2. Partner operational status check
    const isOperational = partner.status === 'ACTIVE';

    // 3. Distance calculation
    const distanceKm = haversineDistance(
      userLat,
      userLng,
      partner.latitude,
      partner.longitude
    );

    // 4. Jurisdiction & State Matching
    const partnerState = (partner.state || '').toLowerCase();
    const isNationalPartner = partner.serviceCoverage === 'NATIONAL';
    const isStateMatch = isNationalPartner || partnerState === userState || partnerState === 'all' || !userState;

    // 5. Suitability Determination
    const isRecommended = isAuthorized && isOperational && isStateMatch && distanceKm <= maxDistanceKm;

    let routingReason = '';
    if (!isAuthorized) {
      routingReason = `Not authorized for scheme (${schemeId}). Routing rejected.`;
    } else if (!isOperational) {
      routingReason = `Branch currently inactive for new applications.`;
    } else if (!isStateMatch) {
      routingReason = `Outside state jurisdiction (${partner.state}).`;
    } else {
      routingReason = `Authorized Channel Partner (${partner.partnerType}) serving ${partner.district || partner.city}, located ${distanceKm} km away.`;
    }

    return {
      ...partner,
      isAuthorized,
      isOperational,
      isStateMatch,
      distanceKm,
      isRecommended,
      routingReason,
      // Partner Type Badge Colors & Labels
      typeLabel: getPartnerTypeLabel(partner.partnerType),
      priorityScore: calculatePriorityScore(partner, isAuthorized, isStateMatch, distanceKm)
    };
  });

  // Filter and sort:
  // Show authorized and suitable partners first, sorted by distance and priority score
  let filtered = evaluatedPartners;

  if (filterType !== 'ALL') {
    filtered = filtered.filter(p => p.partnerType === filterType);
  }

  // Separate into Recommended (Authorized & Nearby) vs Other Branches
  const authorizedPartners = filtered
    .filter(p => p.isAuthorized && p.isOperational)
    .sort((a, b) => a.distanceKm - b.distanceKm);

  const unauthorizedNearby = filtered
    .filter(p => !p.isAuthorized && p.distanceKm <= 50)
    .sort((a, b) => a.distanceKm - b.distanceKm);

  return {
    schemeId,
    userLocation: { lat: userLat, lng: userLng, state: userState, district: userDistrict },
    totalAuthorizedCount: authorizedPartners.length,
    recommendedPartners: authorizedPartners,
    unauthorizedNearbyPartnersNotice: unauthorizedNearby.slice(0, 3), // Transparency notice for user
    partnerTypeStats: {
      SCA: authorizedPartners.filter(p => p.partnerType === 'SCA').length,
      PSB: authorizedPartners.filter(p => p.partnerType === 'PSB').length,
      RRB: authorizedPartners.filter(p => p.partnerType === 'RRB').length,
      MFI: authorizedPartners.filter(p => p.partnerType === 'MFI').length
    }
  };
}

function calculatePriorityScore(partner, isAuthorized, isStateMatch, distanceKm) {
  if (!isAuthorized) return 0;
  let score = 1000 - distanceKm;
  if (partner.partnerType === 'SCA') score += 200; // State Channelizing Agencies given primary routing priority for SC concessional schemes
  if (isStateMatch) score += 100;
  if (partner.hasOnlineApplication) score += 50;
  return Math.max(0, score);
}

function getPartnerTypeLabel(type) {
  const map = {
    'SCA': 'State Channelizing Agency (SCA)',
    'PSB': 'Public Sector Bank (PSB)',
    'RRB': 'Regional Rural Bank (RRB)',
    'MFI': 'NBFC - Micro Finance Institution (MFI)'
  };
  return map[type] || type;
}

module.exports = {
  haversineDistance,
  routeChannelPartners
};
