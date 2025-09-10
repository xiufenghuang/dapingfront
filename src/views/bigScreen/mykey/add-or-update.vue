<template>
	<el-dialog v-model="visible" :title="!dataForm.id ? '新增' : '修改'" :close-on-click-modal="false" draggable>
  <el-form ref="dataFormRef" :model="dataForm" :rules="dataRules" :label-width="100">
  <el-form-item label="键，用于唯一标识值（可根据需要添加唯一约束）" prop="myk">
      <el-input v-model="dataForm.myk" placeholder="键，用于唯一标识值（可根据需要添加唯一约束）"></el-input>
  </el-form-item>
  <el-form-item label="值，存储对应键的内容，使用TEXT类型支持较长文本" prop="myv">
      <el-input v-model="dataForm.myv" placeholder="值，存储对应键的内容，使用TEXT类型支持较长文本"></el-input>
  </el-form-item>
  <el-form-item label="大屏幕种类标识" prop="mytype">
      <el-input v-model="dataForm.mytype" placeholder="大屏幕种类标识"></el-input>
  </el-form-item>
  </el-form>
		<template #footer>
			<el-button @click="visible = false">取消</el-button>
			<el-button type="primary" @click="submitHandle()">确定</el-button>
		</template>
	</el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus/es'
import { useBigScreenMykeyApi, useBigScreenMykeySubmitApi } from '@/api/bigScreen/mykey'

const emit = defineEmits(['refreshDataList'])

const visible = defineModel<boolean>('visible')
const dataFormRef = ref()

const dataForm = reactive({
	id: '',
	myk: '',
	myv: '',
	mytype: ''})

const init = (id?: number) => {
	if (id) {
		getMykey(id)
	}
}

const getMykey = (id: number) => {
	useBigScreenMykeyApi(id).then(res => {
		Object.assign(dataForm, res.data)
	})
}

const dataRules = ref({
	myk: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	myv: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	mytype: [{ required: true, message: '必填项不能为空', trigger: 'blur' }]})

// 表单提交
const submitHandle = () => {
	dataFormRef.value.validate(async (valid: boolean) => {
		if (!valid) {
			return false
		}


		useBigScreenMykeySubmitApi(dataForm).then(() => {
			ElMessage.success({
				message: '操作成功',
				duration: 500,
				onClose: () => {
					visible.value = false
					emit('refreshDataList')
				}
			})
		})
	})
}

defineExpose({
	init
})
</script>
