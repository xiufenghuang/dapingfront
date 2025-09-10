import service from '@/utils/request'

export const useBigScreenKeyApi = (id: number) => {
	return service.get('/bigScreen/key/' + id)
}

export const useBigScreenKeySubmitApi = (dataForm: any) => {
	if (dataForm.id) {
		return service.put('/bigScreen/key', dataForm)
	} else {
		return service.post('/bigScreen/key', dataForm)
	}
}