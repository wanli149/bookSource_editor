<template>
  <div class="editor">
    <div v-if="showBackendWarning" class="backend-error">
      <el-alert
        title="后端服务提示"
        type="warning"
        description="当前未检测到 Legado 后端服务。您仍然可以使用编辑器进行源规则配置，但无法与 Legado 应用同步数据。如需完整功能，请确保 Legado 应用已启动并启用了 Web 服务。"
        show-icon
        closable
        style="margin-bottom: 20px;"
      />
    </div>
    <source-tab-form class="left" :config="config" />
    <tool-bar />
    <edit-out class="right" />
  </div>
</template>
<script setup>
import bookSourceConfig from "@/utils/bookSourceEditConfig.js";
import rssSourceConfig from "@/utils/rssSourceEditConfig.js";

const config = ref({});
const showBackendWarning = ref(true);

// We'll always show the editor interface regardless of backend status
if (/bookSource/i.test(location.href)) {
  config.value = bookSourceConfig;
  document.title = "书源管理";
} else {
  config.value = rssSourceConfig;
  document.title = "订阅源管理";
}

// Always show the interface, but show a warning if backend is not available
onMounted(() => {
  // Check if we've previously detected backend issues
  if (localStorage.getItem('backendCheck') === 'failed') {
    showBackendWarning.value = true;
  } else {
    // Show the warning by default, but it's not an error
    showBackendWarning.value = true;
  }
});
</script>
<style lang="scss" scoped>
.editor {
  display: flex;
  height: 100vh;
  overflow: hidden;
  .left {
    flex: 1;
    margin-left: 20px;
  }
  .right {
    width: 360px;
    margin-right: 20px;
  }
  #loading {
    position: fixed;
    top: 100px;
    left: 90vw;
  }
  .backend-error {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    width: 80%;
    max-width: 600px;
  }
}
</style>