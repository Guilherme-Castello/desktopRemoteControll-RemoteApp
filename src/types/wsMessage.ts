export type MessageType = "test" | "redirectMessage" | "mediaPlayPause" | "connectionMessage" | "debugUserConnections" | "volumeUp" | "volumeDown" | "volumeDefine"

export type Payload = {
    message?: string
}

export type Header = {
    userId: string
    platform: string
}

export interface WsMessage {
    messageType: MessageType
    payload: Payload
    headers?: Header
}