// src/pages/Verify.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ConfidenceMeter } from '../components/ui/ConfidenceMeter';
import { VerdictBadge } from '../components/ui/VerdictBadge';
import { EvidenceCard } from '../components/ui/EvidenceCard';
import './Verify.css';

interface VerificationResult {
  verdict: 'Real' | 'Fake' | 'Misleading' | 'Unverified';
  summary: string;
  proofs: string[];
  analyzed_text?: string;
}

interface Evidence {
  title: string;
  source: string;
  url: string;
}

const verdictMapping: Record<VerificationResult['verdict'], 'Verified' | 'Fake' | 'Possibly Misleading'> = {
  Real: 'Verified',
  Fake: 'Fake',
  Misleading: 'Possibly Misleading',
  Unverified: 'Possibly Misleading'
};

const getConfidenceScore = (verdict: VerificationResult['verdict']): number => {
  switch (verdict) {
    case 'Real': return 90;
    case 'Fake': return 85;
    case 'Misleading': return 60;
    case 'Unverified': return 30;
    default: return 0;
  }
};

const Verify: React.FC = () => {
  const [textToVerify, setTextToVerify] = useState('');
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { token, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) navigate('/auth');
  }, [isAuthenticated, navigate]);

  const handleVerify = async () => {
    if (!textToVerify.trim()) return setError('Please enter text to verify.');
    if (!token) return navigate('/auth');

    setIsLoading(true);
    setError(null);
    setVerificationResult(null);

    try {
      console.log('🔍 Sending request to:', 'http://localhost:5000/api/verify-text');
      console.log('📝 Request Body:', { text: textToVerify });

      const response = await fetch('http://localhost:5000/api/verify-text', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text: textToVerify })
      });

      console.log('📨 Response status:', response.status);

      if (!response.ok) {
        const data = await response.json().catch(() => ({ message: 'Unknown error' }));
        throw new Error(data.message || 'Verification failed.');
      }

      const data: VerificationResult = await response.json();
      console.log('✅ Verification Results Received:', data);
      setVerificationResult(data);
    } catch (err: any) {
      console.error('💥 Verification Error:', err);
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="verify-container">
      <h1>Verify Text Content</h1>
      
      <textarea
        className="text-input"
        value={textToVerify}
        onChange={e => setTextToVerify(e.target.value)}
        placeholder="Paste the news article or social post..."
        rows={10}
      />
      
      <button 
        onClick={handleVerify} 
        disabled={isLoading || !textToVerify.trim()}
        className="verify-button"
      >
        {isLoading ? 'Verifying...' : 'Verify Now'}
      </button>

      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}

      {verificationResult && (
        <div className="results-section">
          <h2>Verification Results</h2>
          
          <div className="verdict-display">
            <VerdictBadge verdict={verdictMapping[verificationResult.verdict]} />
            <ConfidenceMeter
              confidence={getConfidenceScore(verificationResult.verdict)}
              verdict={verdictMapping[verificationResult.verdict]}
            />
          </div>

          <div className="summary-section">
            <h3>Summary</h3>
            <p>{verificationResult.summary}</p>
          </div>

          <div className="proofs-section">
            <h3>Evidence & Analysis</h3>
            <div className="proofs-list">
              {verificationResult.proofs.map((proof, idx) => (
                <EvidenceCard
                  key={idx}
                  evidence={{
                    title: proof,
                    source: 'AI Verification System',
                    url: '#'
                  }}
                  type="factCheck"
                />
              ))}
            </div>
          </div>

          {verificationResult.analyzed_text && (
            <div className="analyzed-text">
              <h3>Analyzed Text</h3>
              <p>{verificationResult.analyzed_text}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Verify;