import messagesData from "../data/message.json";

const cloneData = (value) => JSON.parse(JSON.stringify(value));

export async function getMessagesData() {
  return cloneData(messagesData);
}
