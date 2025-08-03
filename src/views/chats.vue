<template>
  <el-container class="chat-container">
    <el-header height="60px" class="chat-header">
      <span class="chat-title">聊天室</span>
      <div style="display: flex; margin-left: auto; gap: 10px;">
        <el-button type="info" @click="showMessage" style="color: white;">
          查詢聊天記錄
        </el-button>
        <el-button type="info" @click="showDialog = true" style="color: white;">
          修改暱稱
        </el-button>
      </div>

    </el-header>

    <el-main class="chat-main">
      <div class="chat-messages" ref="chatWindow">
        <div
            v-for="(msg, index) in messages"
            :key="index"
            class="chat-message"
            style="white-space: pre-wrap; word-break: break-word; padding: 4px 8px; background: #f0f0f0; border-radius: 4px; margin-bottom: 8px;"
        >
          {{ msg }}
        </div>
      </div>
    </el-main>

    <el-footer height="80px" class="chat-footer">
      <el-input
          v-model="message"
          placeholder="輸入訊息..."
          @keyup.enter="sendMessage"
          class="chat-input"
      />
      <el-button type="info" @click="sendMessage" class="chat-button">
        發送
      </el-button>
    </el-footer>

    <!-- 暱稱設定彈窗 -->
    <el-dialog
        title="請輸入你的暱稱"
        v-model="showDialog"
        width="400px"
        :close-on-click-modal="false"
        :show-close="false"
        align-center
    >
      <el-input v-model="nickname" placeholder="你的暱稱"/>
      <template #footer>
        <el-button type="primary" @click="enterChat" :disabled="!nickname">
          進入聊天室
        </el-button>
      </template>
    </el-dialog>

  </el-container>
</template>

<script setup>
import {ref, onBeforeUnmount, nextTick, watch, onMounted} from 'vue'
import {useStore} from 'vuex'

const store = useStore()
const message = ref('')
const messages = ref([])
let socket = null
const chatWindow = ref(null)
const showDialog = ref(true)
const nickname = ref(store.state.userInfo.nickname || '')
const connected = ref(false)

const scrollToBottom = () => {
  nextTick(() => {
    requestAnimationFrame(() => {
      if (chatWindow.value) {
        chatWindow.value.scrollTop = chatWindow.value.scrollHeight
      }
    })
  })
}

const enterChat = () => {
  if (!nickname.value.trim()) return

  // 如果之前连接了socket，先关闭
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.close()
    socket = null
  }

  store.commit('nickname', nickname.value)  // 更新昵称到 store
  showDialog.value = false
  connectSocket()
}

// 發送消息
const sendMessage = () => {
  if (message.value && socket?.readyState === WebSocket.OPEN) {
    const formattedMessage = JSON.stringify({
      nickname: nickname.value,
      content: message.value,
      create_time: new Date().toLocaleString().replace(/\//g, '-'),
    })
    socket.send(formattedMessage)
    message.value = ''
  }
}

const connectSocket = () => {
  socket = new WebSocket('wss://server.thornasa.com:7001/chat/ws')
  // socket = new WebSocket('ws://127.0.0.1:8002/chat/ws')

  socket.onopen = () => {
    messages.value.push(`✅ ${nickname.value} 已進入聊天室`)
    connected.value = true
    scrollToBottom()
  }

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data)
      const displayMsg = `${data.nickname} ${data.create_time} 說：\n${data.content}`
      messages.value.push(displayMsg)
    } catch (error) {
      messages.value.push(event.data)
    }
    scrollToBottom()
  }

  socket.onclose = () => {
    messages.value.push('❌ 已與聊天室斷開連接')
    connected.value = false
    scrollToBottom()
  }
}

const showMessage = () => {

}

const query_chat = async() => {

}

onBeforeUnmount(() => {
  socket?.close()
  socket = null
})

onMounted(() => {
  if (store.state.userInfo.nickname && store.state.userInfo.nickname.trim()) {
    nickname.value = store.state.userInfo.nickname
    showDialog.value = false
    connectSocket()
  } else {
    showDialog.value = true
  }
})
</script>

<style scoped>
.chat-container {
  width: 70%;
  margin: 0 auto;
  height: 80vh;
  background-color: #f5f7fa;
  display: flex;
  flex-direction: column;
}

.chat-header {
  background-color: #2B3035;
  color: white;
  display: flex;
  align-items: center;
  padding-left: 20px;
  font-size: 18px;
}

.chat-main {
  flex: 1;
  overflow: hidden; /* ✅ 防止双滚动条 */
  display: flex;
  flex-direction: column;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 5px;
  max-height: 100%;
}

.chat-message {
  align-self: flex-start;
}

.chat-footer {
  display: flex;
  gap: 10px;
  padding: 10px 20px;
  background-color: #ffffff;
  border-top: 1px solid #ebeef5;
}

.chat-input {
  flex: 1;
}

.chat-button {
  width: 100px;
  height: 100%;
}
</style>
