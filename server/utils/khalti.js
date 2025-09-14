import fetch from "node-fetch";

export const initiateKhaltiPayment = async ({
  amount,
  purchase_order_id,
  return_url,
  website_url
}) => {
  try {
    const res = await fetch("https://dev.khalti.com/api/v2/epayment/initiate/", {
      method: "POST",
      headers: {
        "Authorization": `Key ${process.env.KHALTI_SECRET_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        return_url,
        website_url,
        amount,
        purchase_order_id,
        purchase_order_name: "Order Payment"
      })
    });

    const data = await res.json();

    if (!data.payment_url) {
      console.error(" Khalti API error:", data);
      return null;
    }

    return data.payment_url;
  } catch (err) {
    console.error(" Khalti fetch error:", err);
    return null;
  }
};
