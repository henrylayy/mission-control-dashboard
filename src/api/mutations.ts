import { gqlFetch } from "./graphql";

// MUTATION : SEND MESSAGE STRING
export type SendMessage = {
  uid: string
}

export type RawSendMessage = {
  insert_message?: {
    returning?: {
      uid: string
    }[]
  }
}

const SEND_MSG_STRING = `
  mutation SendMessageString($payload_string: String!) {
    insert_message(
      objects: [
        {
          beacon_uid: "985141ba-f0f6-44bd-81ff-31a91fdf1925"
          direction: upstream
          custom_id: 1242123
          payload_string: $payload_string
        }
      ]
    ) {
      returning {
        uid
      }
    }
  }
`;

export function mutateMessageString(token: string, payload_string: string) {
  return gqlFetch(token, SEND_MSG_STRING, { payload_string });
}