
/**
 * VakıfBank VPOS 7/24 v3.0 Entegrasyon Servisi
 * MpiSignature: SHA-256 (Base64)
 */

interface VposParams {
  merchantId: string;
  password: string;
  terminalNo: string;
  amount: number;
  cardNumber: string;
  expiryDate: string; 
  cvv: string;
  orderId: string;
  installment: number;
}

/**
 * SHA-256 Hash üretir ve Base64'e çevirir. 
 * Banka sunucusunun (Windows/ASP.NET) tam uyumla okuyabileceği şekilde encode edilir.
 */
async function generateVposSignature(data: string): Promise<string> {
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data);
  const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
  
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashString = hashArray.map(b => String.fromCharCode(b)).join('');
  return btoa(hashString);
}

export const prepareVpos3DForm = async (params: VposParams) => {
  const { merchantId, password, terminalNo, amount, cardNumber, expiryDate, cvv, orderId, installment } = params;
  
  // Tutar: Noktasız kuruş. (Örn: 1.250,50 -> 125050)
  const formattedAmount = Math.round(amount * 100).toString();
  
  // Tarih: YYMM (Banka dökümanındaki zorunlu format)
  const [mm, yy] = expiryDate.split('/');
  const formattedExpiry = `${yy}${mm}`;

  // Geri dönüş adresleri (Banka işlem bitince buralara POST atar)
  const currentUrl = window.location.origin;
  const successUrl = `${currentUrl}/?payment=success`;
  const errorUrl = `${currentUrl}/?payment=error`;
  
  const type = "Sale";
  const currency = "949"; 
  const instCount = installment > 1 ? installment.toString() : "0";

  /**
   * VakıfBank v3.0 Hash Sıralaması:
   * MerchantId + OrderId + Amount + SuccessUrl + ErrorUrl + TransactionType + InstallmentCount + Password
   */
  const hashString = `${merchantId}${orderId}${formattedAmount}${successUrl}${errorUrl}${type}${instCount}${password}`;
  const signature = await generateVposSignature(hashString);

  return {
    action: "https://onlineodeme.vakifbank.com.tr/Vpos724v3/VNP/GetVNP.aspx",
    fields: {
      "Pan": cardNumber.replace(/\s/g, ''),
      "Cvv2": cvv,
      "Expiry": formattedExpiry,
      "Amount": formattedAmount,
      "OrderId": orderId,
      "SuccessUrl": successUrl,
      "ErrorUrl": errorUrl,
      "MerchantId": merchantId,
      "TerminalNo": terminalNo,
      "TransactionType": type,
      "CurrencyCode": currency,
      "InstallmentCount": instCount,
      "VerifyEnrollmentRequestId": orderId,
      "MpiSignature": signature
    }
  };
};
