import crypto from "crypto";

export const generateEsewaSignature = (pid, amt) => {
  const merchantCode = process.env.ESEWA_MERCHANT_CODE || "EPAYTEST";
  const merchantSecret = process.env.ESEWA_SECRET_KEY?.trim();

  if (!merchantSecret) throw new Error("ESEWA_SECRET_KEY not defined");

  const formattedAmount = Number(amt).toFixed(2);

  
  const baseString = `amt=${formattedAmount},pid=${pid},scd=${merchantCode}`;

  return crypto.createHmac("sha256", merchantSecret).update(baseString).digest("base64");
};

export const generateEsewaFormHTML = ({ pid, amt, su, fu }) => {
  const merchantCode = process.env.ESEWA_MERCHANT_CODE || "EPAYTEST";
  const formattedAmount = Number(amt).toFixed(2);
  const signature = generateEsewaSignature(pid, formattedAmount);

  return `
    <html
      <body onload="document.forms['esewaForm'].submit();">
        <form name="esewaForm" method="POST" action="https://rc-epay.esewa.com.np/api/epay/main/v2/form">
          <input type="hidden" name="amt" value="${formattedAmount}" />
          <input type="hidden" name="pid" value="${pid}" />
          <input type="hidden" name="scd" value="${merchantCode}" />
          <input type="hidden" name="su" value="${su}" />
          <input type="hidden" name="fu" value="${fu}" />
          <input type="hidden" name="signed_field_names" value="amt,pid,scd" />
          <input type="hidden" name="signature" value="${signature}" />
        </form>
      </body>
    </html>
  `;
};

export const verifyEsewaSignature = ({ signature, pid, amt }) => {
  const expectedSignature = generateEsewaSignature(pid, Number(amt));
  return signature === expectedSignature;
};
