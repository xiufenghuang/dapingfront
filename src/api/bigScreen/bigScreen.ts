import service from '@/utils/request'

export const useBigScreenBigScreenApi = (id: number) => {
	return service.get('/bigScreen/config/' + id)
}

export const useBigScreenBigScreenSubmitApi = (dataForm: any) => {
	if (dataForm.id) {
		return service.put('/bigScreen/config', dataForm)
	} else {
		return service.post('/bigScreen/config', dataForm)
	}
}