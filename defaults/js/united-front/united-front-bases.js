/**
 * 全国统战教学基地 - 交互脚本
 */

$(document).ready(function() {
	// 初始化页面
	initializePage();
	
	// 模拟加载地图数据
	loadMapData();
});

/**
 * 初始化页面
 */
function initializePage() {
	// 显示全国地图视图
	showView('nationalView');
	
	// 默认选中"全部"分类
	$('.category-item[data-category="all"]').addClass('active');
	
	// 绑定分类点击事件
	bindCategoryEvents();
	
	// 添加地图交互效果
	enhanceMapInteractivity();
}

/**
 * 视图切换
 */
function showView(viewId) {
	$('.view-container').removeClass('active');
	$('#' + viewId).addClass('active');
	
	// 滚动到顶部
	window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * 显示省级视图
 */
function showProvinceView(provinceName, baseCount) {
	// 切换到省级视图
	showView('provinceView');
	
	// 更新省名称
	$('#currentProvinceName').text(provinceName);
	$('#provinceBaseCount').text(baseCount);
	
	// 更新面包屑
	updateBreadcrumb('省级视图', provinceName);
	
	// 加载省级教学基地列表
	loadProvinceBaseList(provinceName);
	
	// 重置分类选择
	$('.category-item').removeClass('active');
	$('.category-item[data-category="all"]').addClass('active');
	
	// 更新省级地图
	renderProvinceMap(provinceName);
}

/**
 * 返回全国视图
 */
function backToNational() {
	showView('nationalView');
	updateBreadcrumb('全国视图');
}

/**
 * 显示基地详情
 */
function showBaseDetail(baseId) {
	// 切换到详情视图
	showView('baseDetail');
	
	// 加载基地详情数据
	loadBaseDetail(baseId);
	
	// 默认显示简介标签
	switchTab('intro');
	
	// 更新面包屑
	const baseName = getBaseName(baseId);
	updateBreadcrumb('基地详情', baseName);
}

/**
 * 返回省级视图
 */
function backToProvince() {
	const provinceName = $('#currentProvinceName').text();
	const baseCount = $('#provinceBaseCount').text();
	showProvinceView(provinceName, parseInt(baseCount));
}

/**
 * 按分类筛选
 */
function filterByCategory(category) {
	// 更新活动状态
	$('.category-item').removeClass('active');
	$('.category-item[data-category="' + category + '"]').addClass('active');
	
	// 筛选基地列表
	const provinceView = $('#provinceView');
	const baseList = provinceView.find('.base-list-item');
	
	if (category === 'all') {
		baseList.show();
	} else {
		baseList.each(function() {
			const itemCategory = $(this).data('category');
			if (itemCategory === category) {
				$(this).show();
			} else {
				$(this).hide();
			}
		});
	}
	
	// 更新显示数量
	const visibleCount = provinceView.find('.base-list-item:visible').length;
	$('.category-item[data-category="' + category + '"] .count').text(visibleCount);
}

/**
 * 切换详情标签
 */
function switchTab(tabName) {
	// 更新标签按钮状态
	$('.tab-btn').removeClass('active');
	$('.tab-btn[data-tab="' + tabName + '"]').addClass('active');
	
	// 切换标签内容
	$('.tab-content').removeClass('active');
	$('#' + tabName + 'Tab').addClass('active');
	
	// 如果是视频标签,可以自动播放
	if (tabName === 'video') {
		// $('#baseVideo')[0].play(); // 可选:自动播放
	}
	
	// 如果是VR标签,初始化VR查看器
	if (tabName === 'vr') {
		initVRViewer();
	}
}

/**
 * 更新面包屑导航
 */
function updateBreadcrumb(level, name) {
	const breadcrumb = $('.breadcrumb-container');
	
	if (level === '全国视图') {
		breadcrumb.html(`
			<a href="united-front-home.html">首页</a>
			<i class="fa fa-angle-right"></i>
			<span>全国统战教学基地</span>
		`);
	} else if (level === '省级视图') {
		breadcrumb.html(`
			<a href="united-front-home.html">首页</a>
			<i class="fa fa-angle-right"></i>
			<a href="javascript:backToNational()">全国统战教学基地</a>
			<i class="fa fa-angle-right"></i>
			<span>${name}</span>
		`);
	} else if (level === '基地详情') {
		const provinceName = $('#currentProvinceName').text();
		breadcrumb.html(`
			<a href="united-front-home.html">首页</a>
			<i class="fa fa-angle-right"></i>
			<a href="javascript:backToNational()">全国统战教学基地</a>
			<i class="fa fa-angle-right"></i>
			<a href="javascript:backToProvince()">${provinceName}</a>
			<i class="fa fa-angle-right"></i>
			<span>${name}</span>
		`);
	}
}

/**
 * 加载地图数据（模拟）
 */
function loadMapData() {
	const provinces = [
		{ name: '北京', count: 15, hasBase: true },
		{ name: '上海', count: 12, hasBase: true },
		{ name: '广东', count: 28, hasBase: true },
		{ name: '江苏', count: 22, hasBase: true },
		{ name: '浙江', count: 18, hasBase: true },
		{ name: '山东', count: 20, hasBase: true },
		{ name: '四川', count: 16, hasBase: true },
		{ name: '河南', count: 14, hasBase: true },
		{ name: '河北', count: 13, hasBase: true },
		{ name: '湖北', count: 11, hasBase: true },
		{ name: '湖南', count: 10, hasBase: true },
		{ name: '福建', count: 9, hasBase: true },
		{ name: '安徽', count: 8, hasBase: true },
		{ name: '陕西', count: 7, hasBase: true },
		{ name: '重庆', count: 6, hasBase: true },
		{ name: '辽宁', count: 5, hasBase: true },
		{ name: '江西', count: 5, hasBase: true },
		{ name: '云南', count: 4, hasBase: true }
	];
	
	// 更新总数统计
	const totalBases = provinces.reduce((sum, p) => sum + p.count, 0);
	$('#totalBasesCount').text(totalBases);
	$('#provincesCount').text(provinces.length);
	
	// 标记有教学基地的省份
	provinces.forEach(province => {
		const provinceElement = $('g[data-province="' + province.name + '"]');
		if (province.hasBase) {
			provinceElement.find('circle').addClass('active');
		}
	});
}

/**
 * 加载省级教学基地列表（模拟数据）
 */
function loadProvinceBaseList(provinceName) {
	// 模拟数据
	const mockBases = {
		'北京': [
			{ id: 1, name: '中央社会主义学院', type: '国家级', category: 'national' },
			{ id: 2, name: '北京市社会主义学院', type: '省级', category: 'provincial' },
			{ id: 3, name: '中国人民大学统战基地', type: '高校', category: 'university' },
			{ id: 4, name: '北京大学统战教育中心', type: '高校', category: 'university' },
			{ id: 5, name: '清华大学统战研究所', type: '高校', category: 'university' }
		],
		'上海': [
			{ id: 6, name: '上海市社会主义学院', type: '省级', category: 'provincial' },
			{ id: 7, name: '复旦大学统战基地', type: '高校', category: 'university' },
			{ id: 8, name: '上海交通大学统战中心', type: '高校', category: 'university' },
			{ id: 9, name: '上海统战文化园', type: '文化教育', category: 'culture' }
		],
		'广东': [
			{ id: 10, name: '广东省社会主义学院', type: '省级', category: 'provincial' },
			{ id: 11, name: '深圳市统战干部学院', type: '市级', category: 'municipal' },
			{ id: 12, name: '中山大学统战研究基地', type: '高校', category: 'university' },
			{ id: 13, name: '广州统战教育实践基地', type: '实践基地', category: 'practice' }
		]
	};
	
	const bases = mockBases[provinceName] || [];
	const baseListHtml = bases.map(base => `
		<li class="base-list-item" data-category="${base.category}" onclick="showBaseDetail(${base.id})">
			<div class="base-name">${base.name}</div>
			<div class="base-type">${base.type}</div>
		</li>
	`).join('');
	
	$('#provinceBaseList').html(baseListHtml);
	
	// 更新分类统计
	updateCategoryCount(bases);
}

/**
 * 更新分类统计
 */
function updateCategoryCount(bases) {
	const counts = {
		all: bases.length,
		national: bases.filter(b => b.category === 'national').length,
		provincial: bases.filter(b => b.category === 'provincial').length,
		municipal: bases.filter(b => b.category === 'municipal').length,
		university: bases.filter(b => b.category === 'university').length,
		practice: bases.filter(b => b.category === 'practice').length,
		culture: bases.filter(b => b.category === 'culture').length
	};
	
	Object.keys(counts).forEach(key => {
		$('.category-item[data-category="' + key + '"] .count').text(counts[key]);
	});
}

/**
 * 加载基地详情（模拟数据）
 */
function loadBaseDetail(baseId) {
	// 模拟详细数据
	const mockDetail = {
		name: '中央社会主义学院',
		level: '国家级',
		type: '综合性统战教育基地',
		established: '1956年10月',
		intro: '中央社会主义学院是中国共产党创办并领导的统一战线性质的政治学院，是民主党派和无党派人士的联合党校，是统一战线人才教育培养的主阵地。学院坚持"社院姓社"，突出政治培训，强化共识教育，着力培养一批坚定的马克思主义者、忠诚的爱国者和合格的社会主义建设者。',
		mission: '学院的主要任务是培训民主党派和无党派人士、非公有制经济人士、党外知识分子、新的社会阶层人士、宗教界人士、港澳台侨代表人士等统一战线各领域代表人士，以及统战干部、政协干部。通过系统的理论学习和实践锻炼,提高学员的政治把握能力、参政议政能力、组织领导能力、合作共事能力和解决自身问题能力。',
		address: '北京市海淀区万寿寺北路6号',
		phone: '010-68706114',
		email: 'info@zysy.org.cn',
		website: 'www.zysy.org.cn',
		hours: '周一至周五 9:00-17:00',
		capacity: '可同时容纳500人培训',
		facilities: '拥有现代化教学楼、图书馆、报告厅、多媒体教室、学员宿舍等完善设施'
	};
	
	// 更新详情内容
	$('#detailTitle').text(mockDetail.name);
	$('#detailIntro').html(`
		<p>${mockDetail.intro}</p>
		<p>${mockDetail.mission}</p>
	`);
	
	// 更新基本信息
	$('#baseAddress').text(mockDetail.address);
	$('#basePhone').text(mockDetail.phone);
	$('#baseEmail').text(mockDetail.email);
	$('#baseWebsite').text(mockDetail.website);
	$('#baseHours').text(mockDetail.hours);
	$('#baseEstablished').text(mockDetail.established);
	$('#baseCapacity').text(mockDetail.capacity);
	$('#baseFacilities').text(mockDetail.facilities);
}

/**
 * 获取基地名称
 */
function getBaseName(baseId) {
	// 简化实现,实际应从数据中获取
	const names = {
		1: '中央社会主义学院',
		2: '北京市社会主义学院',
		3: '中国人民大学统战基地',
		6: '上海市社会主义学院',
		10: '广东省社会主义学院'
	};
	return names[baseId] || '教学基地';
}

/**
 * 绑定分类事件
 */
function bindCategoryEvents() {
	$('.category-item').on('click', function() {
		const category = $(this).data('category');
		filterByCategory(category);
	});
}

/**
 * 增强地图交互性
 */
function enhanceMapInteractivity() {
	// 省份圆圈悬停效果
	$('.province-group').on('mouseenter', function() {
		$(this).find('.province-circle').attr('r', 30);
	}).on('mouseleave', function() {
		$(this).find('.province-circle').attr('r', 25);
	});
	
	// 添加提示信息
	$('.province-group').attr('title', function() {
		const name = $(this).data('province');
		const count = $(this).find('.province-count').text();
		return `${name}: ${count}个教学基地`;
	});
}

/**
 * 渲染省级地图（简化版）
 */
function renderProvinceMap(provinceName) {
	// 模拟省级地图中的教学基地标记
	const mockMarkers = [
		{ name: '基地1', x: 150, y: 100 },
		{ name: '基地2', x: 250, y: 150 },
		{ name: '基地3', x: 350, y: 120 },
		{ name: '基地4', x: 450, y: 180 },
		{ name: '基地5', x: 300, y: 220 }
	];
	
	// 这里可以使用更复杂的地图库如ECharts或Leaflet
	// 当前仅作示意
	console.log('Rendering province map for:', provinceName);
}

/**
 * 初始化VR查看器
 */
function initVRViewer() {
	// 这里集成实际的VR查看器库
	// 例如: A-Frame, Three.js, Pannellum等
	console.log('Initializing VR viewer...');
	
	// 模拟VR加载
	$('.vr-placeholder').fadeIn();
}

/**
 * 开始VR体验
 */
function startVRTour() {
	// 隐藏占位符,显示VR iframe
	$('.vr-placeholder').fadeOut(300, function() {
		$('.vr-iframe').attr('src', 'about:blank'); // 替换为实际VR URL
	});
}

/**
 * 全屏VR
 */
function fullscreenVR() {
	const elem = document.getElementById('vrContainer');
	if (elem.requestFullscreen) {
		elem.requestFullscreen();
	} else if (elem.webkitRequestFullscreen) {
		elem.webkitRequestFullscreen();
	} else if (elem.msRequestFullscreen) {
		elem.msRequestFullscreen();
	}
}

/**
 * 重置VR视角
 */
function resetVRView() {
	// 调用VR查看器的重置API
	console.log('Resetting VR view...');
}

/**
 * 收藏基地
 */
function collectBase() {
	// 实现收藏功能
	alert('已收藏该教学基地');
}

/**
 * 分享基地
 */
function shareBase() {
	// 实现分享功能
	const baseUrl = window.location.href;
	if (navigator.share) {
		navigator.share({
			title: $('#detailTitle').text(),
			text: '推荐一个统战教学基地',
			url: baseUrl
		}).catch(err => console.log('分享失败:', err));
	} else {
		// 降级方案:复制链接
		const input = document.createElement('input');
		input.value = baseUrl;
		document.body.appendChild(input);
		input.select();
		document.execCommand('copy');
		document.body.removeChild(input);
		alert('链接已复制到剪贴板');
	}
}

/**
 * 预约参观
 */
function bookVisit() {
	// 打开预约表单
	alert('预约功能开发中...');
}

/**
 * 图片画廊点击放大
 */
$(document).on('click', '.gallery-item', function() {
	const imgSrc = $(this).find('img').attr('src');
	const imgAlt = $(this).find('p').text();
	
	// 这里可以集成图片查看器库如Viewer.js或Lightbox
	// 简单实现:新窗口打开
	window.open(imgSrc, '_blank');
});

/**
 * 视频播放控制
 */
$(document).on('play', '#baseVideo', function() {
	console.log('视频开始播放');
});

$(document).on('pause', '#baseVideo', function() {
	console.log('视频暂停');
});

/**
 * 搜索功能（如需要）
 */
function searchBases(keyword) {
	// 实现搜索逻辑
	console.log('Searching for:', keyword);
}

/**
 * 导出数据（如需要）
 */
function exportData() {
	// 导出教学基地数据
	console.log('Exporting data...');
}
