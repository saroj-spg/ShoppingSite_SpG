import crypto from "crypto";

export const generateEsewaFormHTML = ({ amount, orderId, successUrl, failureUrl }) => {
  const merchantCode = process.env.ESEWA_MERCHANT_CODE;

  const formattedAmount = Number(amount).toFixed(2);

  return `
    <html>
      <body onload="document.forms['esewaForm'].submit();">
        <form name="esewaForm" method="POST" action="https://rc-epay.esewa.com.np/api/epay/main/v2/form">
          <input type="hidden" name="amount" value="${formattedAmount}" />
          <input type="hidden" name="tax_amount" value="0" />
          <input type="hidden" name="total_amount" value="${formattedAmount}" />
          <input type="hidden" name="transaction_uuid" value="${orderId}" />
          <input type="hidden" name="product_code" value="${merchantCode || "EPAYTEST"}" />
          <input type="hidden" name="product_service_charge" value="0" />
          <input type="hidden" name="product_delivery_charge" value="0" />
          <input type="hidden" name="success_url" value="${successUrl}" />
          <input type="hidden" name="failure_url" value="${failureUrl}" />
          <input type="hidden" name="signed_field_names" value="total_amount,transaction_uuid,product_code" />
          <input type="hidden" name="signature" value="${generateEsewaSignature(orderId, amount)}" />
        </form>
      </body>
    </html>
  `;
};

export const generateEsewaSignature = (orderId, amount) => {
  const merchantSecret = process.env.ESEWA_SECRET_KEY;
  const formattedAmount = Number(amount).toFixed(2);
  const baseString = `total_amount=${formattedAmount},transaction_uuid=${orderId},product_code=EPAYTEST`;
  return crypto.createHmac("sha256", merchantSecret).update(baseString).digest("hex");
};

export const verifyEsewaSignature = (queryParams) => {
  const { sig, transaction_uuid, total_amount } = queryParams;
  const expectedSignature = generateEsewaSignature(transaction_uuid, Number(total_amount));
  return sig?.toLowerCase() === expectedSignature.toLowerCase();
};
