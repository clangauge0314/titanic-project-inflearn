import { useState, useEffect } from 'react';
import axios from 'axios';

interface ExchangeRateResponse {
  rates: {
    KRW: number;
    JPY: number;
  };
  base: string;
  date: string;
}

interface CurrencyRates {
  USD: number;
  KRW: number;
  JPY: number;
}

export const useCurrency = () => {
  const [rates, setRates] = useState<CurrencyRates>({
    USD: 1,
    KRW: 1300, 
    JPY: 150, 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchExchangeRates = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get<ExchangeRateResponse>(
        'https://api.exchangerate-api.com/v4/latest/USD',
        {
          timeout: 10000,
        }
      );

      setRates({
        USD: 1,
        KRW: response.data.rates.KRW,
        JPY: response.data.rates.JPY,
      });
    } catch (err) {
      console.error('환율 정보를 가져오는데 실패했습니다:', err);
      setError('환율 정보를 가져오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExchangeRates();
  }, []);

  const convertToCurrency = (usdAmount: number, currency: keyof CurrencyRates): number => {
    return usdAmount * rates[currency];
  };

  const formatCurrency = (amount: number, currency: keyof CurrencyRates): string => {
    switch (currency) {
      case 'USD':
        return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      case 'KRW':
        return `₩${Math.round(amount).toLocaleString('ko-KR')}`;
      case 'JPY':
        return `¥${Math.round(amount).toLocaleString('ja-JP')}`;
      default:
        return amount.toString();
    }
  };

  return {
    rates,
    loading,
    error,
    fetchExchangeRates,
    convertToCurrency,
    formatCurrency,
  };
};
