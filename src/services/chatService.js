import messagesData from "../data/message.json";

const cloneData = (value) => JSON.parse(JSON.stringify(value));

export async function getMessagesData() {
  return cloneData(messagesData);
}

// TODO: Replace this mock with the actual API integration when backend is ready
export async function sendProductToSeller(conversationId, productId, productDetails) {
  console.log(`[MOCK API] Sending product ${productId} to conversation ${conversationId}`, productDetails);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: {
          id: `msg-${Date.now()}`,
          type: "product_card",
          sender: "user",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: "Sent",
          content: {
            title: productDetails.title || "Product",
            image: productDetails.image || "",
            price: productDetails.price || "",
            originalPrice: productDetails.originalPrice || "",
            discountLabel: productDetails.discountLabel || ""
          }
        }
      });
    }, 500);
  });
}
