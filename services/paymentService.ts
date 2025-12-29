
/**
 * Mock Payment Service for Iraqi Payment Gateways (ZainCash, QiCard, AsiaHawala)
 * 
 * This service acts as a placeholder for the actual payment bridge.
 */

export interface PaymentResult {
  success: boolean;
  transactionId: string;
}

/**
 * Processes a mock payment through a simulated Iraqi gateway.
 * 
 * @param amount The total amount in IQD
 * @param orderId A unique reference for the order
 */
export const processPayment = async (amount: number, orderId: string): Promise<PaymentResult> => {
  /**
   * TODO: Architectural Implementation Guide & Security Best Practices
   * -----------------------------------------------------------------
   * 
   * 1. SECURITY WARNING: 
   *    NEVER use ZainCash Secret Keys, Merchant IDs with private keys, or any sensitive API credentials
   *    directly in this client-side code. The browser environment is public and keys can be easily stolen.
   * 
   * 2. PROPER INTEGRATION PATH:
   *    In a production environment, this function MUST call your own SECURE BACKEND API 
   *    (built with Node.js, Python, or Go). 
   *    
   *    Sequence:
   *    a. Frontend sends amount/orderId to YOUR Backend.
   *    b. Your Backend signs the request using a JWT and your SECRET_KEY.
   *    c. Your Backend calls the ZainCash "Initiate Transaction" API.
   *    d. Your Backend returns the 'transactionId' and a redirect URL to this Frontend.
   *    e. Frontend redirects the user to ZainCash/QiCard portal.
   * 
   * 3. CURRENT MOCK BEHAVIOR:
   *    Simulates the network latency of external gateways and returns a success response.
   */

  console.log(`[PaymentGateway] Initiating payment for Order ${orderId} - Amount: ${amount} IQD`);

  return new Promise((resolve) => {
    setTimeout(() => {
      const mockTxnId = `MOCK-ZAIN-${Date.now()}-${Math.floor(Math.random() * 9999)}`;
      console.log(`[PaymentGateway] Success. Transaction ID: ${mockTxnId}`);
      
      resolve({
        success: true,
        transactionId: mockTxnId
      });
    }, 2000); // Simulated network delay for Iraqi mobile networks
  });
};
