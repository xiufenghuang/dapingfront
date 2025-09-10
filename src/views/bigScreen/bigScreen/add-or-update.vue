<template>
	<el-dialog v-model="visible" :title="!dataForm.id ? '新增' : '修改'" :close-on-click-modal="false" draggable>
		<el-form ref="dataFormRef" :model="dataForm" :rules="dataRules" :label-width="250">
			<el-form-item label="左侧顶部是否使用自定义数据" prop="leftTopUseCustom">
				<el-radio-group v-model="dataForm.leftTopUseCustom">
					<el-radio :value="0">禁用</el-radio>
					<el-radio :value="1">启用</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item label="总订单数" prop="totalOrderCount">
				<el-input v-model="dataForm.totalOrderCount" placeholder="总订单数"></el-input>
			</el-form-item>
			<el-form-item label="总门店数" prop="totalStoreCount">
				<el-input v-model="dataForm.totalStoreCount" placeholder="总门店数"></el-input>
			</el-form-item>
			<el-form-item label="总营收(万元)" prop="totalRevenue">
				<el-input v-model="dataForm.totalRevenue" placeholder="总营收(万元)"></el-input>
			</el-form-item>
			<el-form-item label="总访问量" prop="totalVisitorCount">
				<el-input v-model="dataForm.totalVisitorCount" placeholder="总访问量"></el-input>
			</el-form-item>
			<el-form-item label="左侧中部是否使用自定义数据" prop="leftCenterUseCustom">
				<el-radio-group v-model="dataForm.leftCenterUseCustom">
					<el-radio :value="0">启用</el-radio>
					<el-radio :value="1">禁用</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item label="上月营收" prop="lastMonthRevenue">
				<el-input v-model="dataForm.lastMonthRevenue" placeholder="上月营收"></el-input>
			</el-form-item>
			<el-form-item label="上月订单数" prop="lastMonthOrderCount">
				<el-input v-model="dataForm.lastMonthOrderCount" placeholder="上月订单数"></el-input>
			</el-form-item>
			<el-form-item label="上月访问量" prop="lastMonthVisitorCount">
				<el-input v-model="dataForm.lastMonthVisitorCount" placeholder="上月访问量"></el-input>
			</el-form-item>
			<el-form-item label="上月鸡蛋重量(kg)" prop="lastMonthEggWeight">
				<el-input v-model="dataForm.lastMonthEggWeight" placeholder="上月鸡蛋重量(kg)"></el-input>
			</el-form-item>
			<el-form-item label="中心底部是否使用自定义数据" prop="centerBottomUseCustom">
				<el-radio-group v-model="dataForm.centerBottomUseCustom">
					<el-radio :value="0">启用</el-radio>
					<el-radio :value="1">禁用</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item label="今日订单目标" prop="todayOrderTarget">
				<el-input v-model="dataForm.todayOrderTarget" placeholder="今日订单目标"></el-input>
			</el-form-item>
			<el-form-item label="订单价格范围-最小值" prop="orderPriceMin">
				<el-input v-model="dataForm.orderPriceMin" placeholder="订单价格范围-最小值"></el-input>
			</el-form-item>
			<el-form-item label="订单价格范围-最大值" prop="orderPriceMax">
				<el-input v-model="dataForm.orderPriceMax" placeholder="订单价格范围-最大值"></el-input>
			</el-form-item>
			<el-form-item label="右侧中部是否使用自定义数据" prop="rightCenterUseCustom">
				<el-radio-group v-model="dataForm.rightCenterUseCustom">
					<el-radio :value="0">启用</el-radio>
					<el-radio :value="1">禁用</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item label="随机调整范围比例" prop="randomAdjustmentRange">
				<el-input v-model="dataForm.randomAdjustmentRange" placeholder="随机调整范围比例"></el-input>
			</el-form-item>
			<el-form-item label="右侧底部是否使用自定义数据" prop="rightBottomUseCustom">
				<el-radio-group v-model="dataForm.rightBottomUseCustom">
					<el-radio :value="0">启用</el-radio>
					<el-radio :value="1">禁用</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item label="今日门店粉丝转化率(%)" prop="todayStoreFansRatio">
				<el-input v-model="dataForm.todayStoreFansRatio" placeholder="今日门店粉丝转化率(%)"></el-input>
			</el-form-item>
			<el-form-item label="今日最大新增粉丝数" prop="todayMaxNewFans">
				<el-input v-model="dataForm.todayMaxNewFans" placeholder="今日最大新增粉丝数"></el-input>
			</el-form-item>
			<el-form-item label="今日转化粉丝比例(%)" prop="todayConvertedFansRatio">
				<el-input v-model="dataForm.todayConvertedFansRatio" placeholder="今日转化粉丝比例(%)"></el-input>
			</el-form-item>
			<el-form-item label="月度门店粉丝转化率(%)" prop="monthStoreFansRatio">
				<el-input v-model="dataForm.monthStoreFansRatio" placeholder="月度门店粉丝转化率(%)"></el-input>
			</el-form-item>
			<el-form-item label="" prop="createdAt">
				<el-input v-model="dataForm.createdAt" placeholder=""></el-input>
			</el-form-item>
			<el-form-item label="" prop="updatedAt">
				<el-input v-model="dataForm.updatedAt" placeholder=""></el-input>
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
import { useBigScreenBigScreenApi, useBigScreenBigScreenSubmitApi } from '@/api/bigScreen/bigScreen'

const emit = defineEmits(['refreshDataList'])

const visible = defineModel<boolean>('visible')
const dataFormRef = ref()

const dataForm = reactive({
	id: '',
	leftTopUseCustom: '',
	totalOrderCount: '',
	totalStoreCount: '',
	totalRevenue: '',
	totalVisitorCount: '',
	leftCenterUseCustom: '',
	lastMonthRevenue: '',
	lastMonthOrderCount: '',
	lastMonthVisitorCount: '',
	lastMonthEggWeight: '',
	centerBottomUseCustom: '',
	todayOrderTarget: '',
	orderPriceMin: '',
	orderPriceMax: '',
	rightCenterUseCustom: '',
	randomAdjustmentRange: '',
	rightBottomUseCustom: '',
	todayStoreFansRatio: '',
	todayMaxNewFans: '',
	todayConvertedFansRatio: '',
	monthStoreFansRatio: '',
	createdAt: '',
	updatedAt: ''
})

const init = (id?: number) => {
	if (id) {
		getBigScreen(id)
	}
}

const getBigScreen = (id: number) => {
	useBigScreenBigScreenApi(id).then(res => {
		Object.assign(dataForm, res.data)
	})
}

const dataRules = ref({
	leftTopUseCustom: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	totalOrderCount: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	totalStoreCount: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	totalRevenue: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	totalVisitorCount: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	leftCenterUseCustom: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	lastMonthRevenue: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	lastMonthOrderCount: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	lastMonthVisitorCount: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	lastMonthEggWeight: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	centerBottomUseCustom: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	todayOrderTarget: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	orderPriceMin: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	orderPriceMax: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	rightCenterUseCustom: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	randomAdjustmentRange: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	rightBottomUseCustom: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	todayStoreFansRatio: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	todayMaxNewFans: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	todayConvertedFansRatio: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	monthStoreFansRatio: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	createdAt: [{ required: true, message: '必填项不能为空', trigger: 'blur' }],
	updatedAt: [{ required: true, message: '必填项不能为空', trigger: 'blur' }]
})

// 表单提交
const submitHandle = () => {
	dataFormRef.value.validate(async (valid: boolean) => {
		if (!valid) {
			return false
		}

		useBigScreenBigScreenSubmitApi(dataForm).then(() => {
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
