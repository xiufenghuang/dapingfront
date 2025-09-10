import service from '@/utils/request'

export const useBigScreenMykeyApi = (id: number) => {
	return service.get('/bigScreen/mykey/' + id)
}

export const useBigScreenMykeySubmitApi = (dataForm: any) => {
	if (dataForm.id) {
		return service.put('/bigScreen/mykey', dataForm)
	} else {
		return service.post('/bigScreen/mykey', dataForm)
	}
}