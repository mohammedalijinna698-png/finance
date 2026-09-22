/**
 * SC FINANCE NAVIGATOR - API CONNECTOR SERVICE
 */

const API_BASE_URL = '/api';

export async function fetchSchemes(params = {}) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_BASE_URL}/schemes${query ? `?${query}` : ''}`);
  if (!res.ok) throw new Error('Failed to fetch schemes');
  return res.json();
}

export async function fetchSchemeById(id) {
  const res = await fetch(`${API_BASE_URL}/schemes/${id}`);
  if (!res.ok) throw new Error('Failed to fetch scheme details');
  return res.json();
}

export async function fetchSchemeDocuments(id) {
  const res = await fetch(`${API_BASE_URL}/schemes/${id}/documents`);
  if (!res.ok) throw new Error('Failed to fetch documents');
  return res.json();
}

export async function fetchPartners() {
  const res = await fetch(`${API_BASE_URL}/partners`);
  if (!res.ok) throw new Error('Failed to fetch partners');
  return res.json();
}

export async function checkSingleEligibility(profile, schemeId) {
  const res = await fetch(`${API_BASE_URL}/eligibility/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile, schemeId })
  });
  if (!res.ok) throw new Error('Eligibility check failed');
  return res.json();
}

export async function matchAllSchemes(profile) {
  const res = await fetch(`${API_BASE_URL}/schemes/match`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile)
  });
  if (!res.ok) throw new Error('Scheme matching failed');
  return res.json();
}

export async function calculateLoanEmi(data) {
  const res = await fetch(`${API_BASE_URL}/emi/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('EMI calculation failed');
  return res.json();
}

export async function routePartners(data) {
  const res = await fetch(`${API_BASE_URL}/partners/route`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Partner routing failed');
  return res.json();
}

export async function parseAiProfile(userPrompt) {
  const res = await fetch(`${API_BASE_URL}/ai/parse-profile`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userPrompt })
  });
  if (!res.ok) throw new Error('AI profile parsing failed');
  return res.json();
}
