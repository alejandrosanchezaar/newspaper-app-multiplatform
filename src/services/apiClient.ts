const baseUrl = 'http://sanger.dia.fi.upm.es/pui-rest-news'

export type Article = {
	id: string
	id_user: string
	username: string
	aut: string
	title: string
	subtitle: string
	abstract: string
	category: string
	thumbnail_image: string
	thumbnail_media_type: 'image/png' | 'image/jpeg' | string
	is_public: '0' | '1'
	is_deleted: '0' | '1'
	update_date: string
}

export type ArticleDetail = {
	id: string
	title: string
	subtitle: string
	abstract: string
	body: string
	category: string
	image_data: string | null
	image_description: string | null
	image_media_type: 'image/jpeg' | 'image/png' | string
	update_date: string
	username: string
}

const APIKEY_ANON = 'ANON05'

export async function getArticles(): Promise<Article[]> {
	const res = await fetch(baseUrl + '/articles', {
		method: 'GET',
		headers: {
			Authorization: `PUIRESTAUTH apikey=${APIKEY_ANON}`,
		},
	})

	if (!res.ok) {
		throw new Error('Request failed: ' + res.status)
	}
	return res.json()
}

export async function getArticleById(id: number | string): Promise<ArticleDetail> {
	const res = await fetch(baseUrl + `/article/${id}`, {
		method: 'GET',
		headers: {
			Authorization: `PUIRESTAUTH apikey=${APIKEY_ANON}`,
		},
	})
	if (!res.ok) {
		throw new Error('Request failed: ' + res.status)
	}
	return res.json()
}
