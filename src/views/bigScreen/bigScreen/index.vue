<template>
		<el-card class="layout-query">
		<el-form ref="queryRef" :inline="true" :model="state.queryForm" @keyup.enter="getDataList()">
			<el-form-item>
				<el-button icon="Search" type="primary" @click="getDataList()">查询</el-button>
			</el-form-item>
			<el-form-item>
				<el-button icon="RefreshRight" @click="reset(queryRef)">重置</el-button>
			</el-form-item>
		</el-form>
	</el-card>

	<el-card>
		<el-space>
			<el-space>
				<el-button icon="Plus" type="primary" @click="addOrUpdateHandle()">新增</el-button>
			</el-space>
			<el-space>
				<el-button plain icon="Download" @click="downloadHandle('/bigScreen/config/export')">导出</el-button>
			</el-space>
			<el-space>
				<el-button icon="Delete" plain type="danger" @click="deleteBatchHandle()">批量删除</el-button>
			</el-space>
		</el-space>
		<el-table v-loading="state.dataListLoading" :data="state.dataList" border class="layout-table" show-overflow-tooltip @selection-change="selectionChangeHandle" >
			<el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
			<el-table-column prop="leftTopUseCustom" label="左侧顶部是否使用自定义数据" header-align="center" align="center"></el-table-column>
			<el-table-column prop="totalOrderCount" label="总订单数" header-align="center" align="center"></el-table-column>
			<el-table-column prop="totalStoreCount" label="总门店数" header-align="center" align="center"></el-table-column>
			<el-table-column prop="totalRevenue" label="总营收(万元)" header-align="center" align="center"></el-table-column>
			<el-table-column prop="totalVisitorCount" label="总访问量" header-align="center" align="center"></el-table-column>
			<el-table-column prop="leftCenterUseCustom" label="左侧中部是否使用自定义数据" header-align="center" align="center"></el-table-column>
			<el-table-column prop="lastMonthRevenue" label="上月营收" header-align="center" align="center"></el-table-column>
			<el-table-column prop="lastMonthOrderCount" label="上月订单数" header-align="center" align="center"></el-table-column>
			<el-table-column prop="lastMonthVisitorCount" label="上月访问量" header-align="center" align="center"></el-table-column>
			<el-table-column prop="lastMonthEggWeight" label="上月鸡蛋重量(kg)" header-align="center" align="center"></el-table-column>
			<el-table-column prop="centerBottomUseCustom" label="中心底部是否使用自定义数据" header-align="center" align="center"></el-table-column>
			<el-table-column prop="todayOrderTarget" label="今日订单目标" header-align="center" align="center"></el-table-column>
			<el-table-column prop="orderPriceMin" label="订单价格范围-最小值" header-align="center" align="center"></el-table-column>
			<el-table-column prop="orderPriceMax" label="订单价格范围-最大值" header-align="center" align="center"></el-table-column>
			<el-table-column prop="rightCenterUseCustom" label="右侧中部是否使用自定义数据" header-align="center" align="center"></el-table-column>
			<el-table-column prop="randomAdjustmentRange" label="随机调整范围比例" header-align="center" align="center"></el-table-column>
			<el-table-column prop="rightBottomUseCustom" label="右侧底部是否使用自定义数据" header-align="center" align="center"></el-table-column>
			<el-table-column prop="todayStoreFansRatio" label="今日门店粉丝转化率(%)" header-align="center" align="center"></el-table-column>
			<el-table-column prop="todayMaxNewFans" label="今日最大新增粉丝数" header-align="center" align="center"></el-table-column>
			<el-table-column prop="todayConvertedFansRatio" label="今日转化粉丝比例(%)" header-align="center" align="center"></el-table-column>
			<el-table-column prop="monthStoreFansRatio" label="月度门店粉丝转化率(%)" header-align="center" align="center"></el-table-column>
			<el-table-column prop="createdAt" label="" header-align="center" align="center"></el-table-column>
			<el-table-column prop="updatedAt" label="" header-align="center" align="center"></el-table-column>
			<el-table-column label="操作" fixed="right" header-align="center" align="center" width="150">
				<template #default="scope">
					<el-button type="primary" link @click="addOrUpdateHandle(scope.row.id)">修改</el-button>
					<el-button type="primary" link @click="deleteBatchHandle(scope.row.id)">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination
			:current-page="state.page"
			:page-sizes="state.pageSizes"
			:page-size="state.limit"
			:total="state.total"
			layout="total, sizes, prev, pager, next, jumper"
			@size-change="sizeChangeHandle"
			@current-change="currentChangeHandle"
		>
		</el-pagination>

		<!-- 弹窗, 新增 / 修改 -->
		<add-or-update v-if="addOrUpdateVisible" ref="addOrUpdateRef" v-model:visible="addOrUpdateVisible" @refreshDataList="getDataList"></add-or-update>
	</el-card>
</template>

<script setup lang="ts" name="BigScreenBigScreenIndex">
	import {useCrud} from '@/hooks'
	import {reactive, nextTick, ref} from 'vue'
	import {IHooksOptions} from '@/hooks/interface'
	import AddOrUpdate from './add-or-update.vue'
	
	const state: IHooksOptions = reactive({
	dataListUrl: '/bigScreen/config/page',
	deleteUrl: '/bigScreen/config',
	queryForm: {
		
	}
})

const queryRef = ref()
const addOrUpdateVisible = ref(false)
const addOrUpdateRef = ref()
const addOrUpdateHandle = (id?: number) => {
	addOrUpdateVisible.value = true
	nextTick(() => addOrUpdateRef.value.init(id))
}


const { getDataList, selectionChangeHandle, sizeChangeHandle, currentChangeHandle, deleteBatchHandle, downloadHandle, reset } = useCrud(state)
</script>
