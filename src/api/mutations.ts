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
  mutation SendMessageString($payloadStr: String!, $beaconUid: uuid!) {
    insert_message(
      objects: [
        {
          beacon_uid: $beaconUid
          direction: upstream
          custom_id: 1242123
          payload_string: $payloadStr
        }
      ]
    ) {
      returning {
        uid
      }
    }
  }
`;

export function mutateMessageString(token: string, payloadStr: string, beaconUid: string) {
  return gqlFetch(token, SEND_MSG_STRING, { payloadStr, beaconUid });
}
