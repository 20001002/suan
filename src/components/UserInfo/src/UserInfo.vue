<script setup lang="ts">
import {
  ElDropdown,
  ElDropdownMenu,
  ElDropdownItem,
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElButton,
  ElMessage
} from 'element-plus'
import { useI18n } from '@/hooks/web/useI18n'
import { useDesign } from '@/hooks/web/useDesign'
import LockDialog from './components/LockDialog.vue'
import { ref, computed } from 'vue'
import LockPage from './components/LockPage.vue'
import { useLockStore } from '@/store/modules/lock'
import { useUserStore } from '@/store/modules/user'
import { editPassword } from '@/api/system/account/index'

const userStore = useUserStore()

const lockStore = useLockStore()

const getIsLock = computed(() => lockStore.getLockInfo?.isLock ?? false)

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('user-info')

const { t } = useI18n()

const loginOut = () => {
  userStore.logoutConfirm()
}

const dialogPassword = ref<boolean>(false)
const oldPassword = ref<string>('')
const newPassword = ref<string>('')

const dialogVisible = ref<boolean>(false)

// 锁定屏幕
const lockScreen = () => {
  dialogVisible.value = true
}

const toPassword = () => {
  oldPassword.value = ''
  newPassword.value = ''
  dialogPassword.value = true
}

const changePassword = () => {
  editPassword({ old_password: oldPassword.value, new_password: newPassword.value }).then((res) => {
    if (res.code == '000000') {
      dialogPassword.value = false
      ElMessage({
        message: '密码修改完成.',
        type: 'success'
      })
    }
  })
}
</script>

<template>
  <el-dialog v-model="dialogPassword" destroy-on-close width="500">
    <template #header=""> </template>
    <el-form>
      <el-form-item label="旧密码">
        <el-input
          type="password"
          v-model="oldPassword"
          placeholder="请输入旧密码"
          show-password
          autocomplete="off"
        />
      </el-form-item>
      <el-form-item label="新密码">
        <el-input
          type="password"
          v-model="newPassword"
          placeholder="请输入新密码"
          show-password
          autocomplete="off"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogPassword = false">取消</el-button>
        <el-button type="primary" @click="changePassword"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
  <ElDropdown class="custom-hover" :class="prefixCls" trigger="click">
    <div class="flex items-center">
      <img
        :src="
          userStore.getUserInfo?.picture == ''
            ? '../../../../src/assets/imgs/avatar.jpg'
            : userStore.getUserInfo?.picture
        "
        alt=""
        class="w-[calc(var(--logo-height)-25px)] rounded-[50%]"
      />
      <span class="<lg:hidden text-14px pl-[5px] text-[var(--top-header-text-color)]">{{
        userStore.getUserInfo?.nickname
      }}</span>
    </div>
    <template #dropdown>
      <ElDropdownMenu>
        <ElDropdownItem>
          <div @click="toPassword">{{ '修改密码' }}</div>
        </ElDropdownItem>
        <ElDropdownItem divided>
          <div @click="lockScreen">{{ t('lock.lockScreen') }}</div>
        </ElDropdownItem>
        <ElDropdownItem>
          <div @click="loginOut">{{ t('common.loginOut') }}</div>
        </ElDropdownItem>
      </ElDropdownMenu>
    </template>
  </ElDropdown>

  <LockDialog v-if="dialogVisible" v-model="dialogVisible" />
  <teleport to="body">
    <transition name="fade-bottom" mode="out-in">
      <LockPage v-if="getIsLock" />
    </transition>
  </teleport>
</template>

<style scoped lang="less">
.fade-bottom-enter-active,
.fade-bottom-leave-active {
  transition:
    opacity 0.25s,
    transform 0.3s;
}

.fade-bottom-enter-from {
  opacity: 0;
  transform: translateY(-10%);
}

.fade-bottom-leave-to {
  opacity: 0;
  transform: translateY(10%);
}
</style>
