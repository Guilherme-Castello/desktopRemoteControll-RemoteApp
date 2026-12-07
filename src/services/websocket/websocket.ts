import { Header, WsMessage } from "@/types/wsMessage"

type MessageHandler = (message: WsMessage) => void

class WebSocketService {
  private socket: WebSocket | null = null
  private listeners = new Map<string, Set<MessageHandler>>()
  private userId = ""

  private header: Header = {userId: this.userId, platform: "android"}

  connect(userId: string) {
    if (this.socket?.readyState === WebSocket.OPEN || this.socket?.readyState === WebSocket.CONNECTING) {
      return
    }
    // this.socket = new WebSocket('ws://desktopremotecontroll-api.onrender.com')
    this.socket = new WebSocket('wss://ed09-2804-14d-8e86-8c3b-7cb2-2a45-917-b157.ngrok-free.app')

    this.userId = userId
    this.header = {...this.header, userId: userId}

    this.socket.onopen = () => {
      console.log("Connected :D")

      this.socket?.send(
        JSON.stringify({
          messageType: "connectionMessage",
          headers: this.header,
          payload: {}
        })
      )
    }

     this.socket.onmessage = (event) => {
      const message: WsMessage = JSON.parse(event.data)

      this.handleMessage(message)
    }

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error)
    }

    this.socket.onclose = () => {
      console.log('WebSocket disconnected')
      this.socket = null
    }
  }

  sendToApi(wsMessage: WsMessage){
    console.log({...wsMessage, headers: this.header})
    this.socket?.send(JSON.stringify({...wsMessage, headers: this.header} as WsMessage))
  }

  subscribe(messageType: string, listener: MessageHandler) {
    let listeners = this.listeners.get(messageType)

    if (!listeners) {
      listeners = new Set<MessageHandler>()
      this.listeners.set(messageType, listeners)
    }

    listeners.add(listener)

    return () => {
      listeners.delete(listener)

      if (listeners.size === 0) {
        this.listeners.delete(messageType)
      }
    }
  }

  private handleMessage(message: WsMessage) {
    const listeners = this.listeners.get(message.messageType)

    if (!listeners) {
      return
    }

    listeners.forEach((listener) => {
      listener(message)
    })
  }
}

export const websocketService = new WebSocketService()
