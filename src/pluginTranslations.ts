import { defineMessages, localized } from './localeMessages';

/** Startup recovery is displayed in a built-in language before remote copy is ready. */
export const temporaryEnglishAction = {
    zh: '临时使用英语（不更改语言偏好）',
    en: 'Use English for now (keep language preference)',
};

/** Network-dependent language guidance remains available in both built-in languages. */
export const languageResourceHelp = {
    zh: '简体中文和英语无需下载。其他语言首次使用时联网加载，成功后缓存在此浏览器。加载失败可重试；启动时也可临时使用英语，不改变已保存的偏好。选择“自动”可跟随 Windy 的语言。短日期统一为“月/日”，完整日期保留“年-月-日”，不随界面语言切换。非中文界面的“全部”和“现在”按钮使用 All 和 Now，完整提示仍使用所选语言。语言框的长名称以省略号显示，展开可查看完整选项。',
    en: 'Simplified Chinese and English need no download. Other languages load online on first use and are cached in this browser after validation. Retry a failed load, or temporarily use English at startup without changing your saved preference. Choose auto to follow Windy’s language. Short dates always use month/day; full dates retain year-month-day, regardless of interface language. Non-Chinese interfaces use All and Now for the compact buttons, with full descriptions in the selected language. Long language names end with an ellipsis; open the selector to see the full options.',
};
import type { ObservationEvent as DirectionEvent } from './observationPlanner';
import type { AstronomyInterval } from './solar';
import type { RadarProvider, RadarOverlayStatus } from './radarOverlay';
import type { LightPollutionOverlayStatus } from './lightPollutionOverlay';
import type { LocationProvider } from './locationProvider';
import type { UpdateNoteKind } from './pluginUpdate';

export const dateSelectionHelp = {
    zh: '在多日总览中，点按起始日期打开日历，或用左右箭头翻页。所有日期选择最早从浏览器当前年份的上一年 1 月 1 日开始，跨年后自动更新。日期和时间按所选机位的时区解释，新疆机位使用北京时间（UTC+8）。超出预报范围的日期可能没有天气数据。',
    en: 'In Multi-day overview, select the start date to open the calendar or use the arrows to move between ranges. All date selectors start no earlier than January 1 of the previous year, based on the browser’s current year, and advance at New Year. Dates and times use the selected site’s time zone, with Beijing time (UTC+8) for sites in Xinjiang. Dates outside the forecast range may have no weather data.',
};
import type { TemperatureUnit, PrecipitationUnit, WindUnit, DistanceUnit } from './unitPreferences';

import type { UiLanguage } from './uiLanguage';

/** Shared interface copy; feature-specific catalogs live in locales/. */
export const translations: Record<UiLanguage, {
    dateLabel: string;
    eventSelectorLabel: string;
    eventButtonTitles: Record<DirectionEvent, string>;
    languageLabel: string;
    followWindyLanguageLabel: string;
    languageLoadingLabel: string;
    languageLoadErrorLabel: string;
    collapsePanelLabel: string;
    expandCompactPanelLabel: string;
    expandPanelLabel: string;
    restorePanelLabel: string;
    fitDirectionLinesLabel: (distance: string) => string;
    restoreSearchZoomLabel: string;
    enableRadarOverlayLabel: string;
    showSkyChartLabel: string;
    hideSkyChartLabel: string;
    showSkyChartDescription: string;
    disableRadarOverlayLabel: string;
    panelIntro: string;
    sunMoonPanelLabel: string;
    summaryViewsLabel: string;
    astronomyPanelLabel: (date: string, isToday: boolean) => string;
    currentMoonPhaseLabel: string;
    astronomyEventsLabel: (date: string, isToday: boolean) => string;
    nightObservationWindowsLabel: string;
    observationEvidenceLabel: string;
    observationEvidenceLoading: string;
    observationEvidenceOutsideRange: string;
    observationEvidenceMissing: string;
    observationEvidencePartial: string;
    observationEvidenceUnavailable: string;
    observationMetricLabels: Record<'totalCloudPercent' | 'precipMm' | 'visibilityKm', string>;
    mapLegendLabel: string;
    eventDirectionLinesLabel: (event: string) => string;
    favoriteLocationsLabel: string;
    locationCopyLabel: (location: string) => string;
    favoriteLocationsCountLabel: (count: number) => string;
    saveCurrentLocationFavoriteLabel: string;
    removeCurrentLocationFavoriteLabel: string;
    pinCurrentLocationLabel: string;
    unpinCurrentLocationLabel: string;
    eventTab: string;
    weatherTab: string;
    guideTab: string;
    settingsTab: string;
    aboutTab: string;
    diagnosticTitle: string;
    diagnosticHint: string;
    diagnosticCopy: string;
    diagnosticCopied: string;
    diagnosticCopyError: string;
    diagnosticStartupFailed: string;
    aboutTabUpdateBadge: string;
    aboutTabUpdateLabel: (version: string) => string;
    retry: string;
    /** Format the complete label so each language owns word order and spacing. */
    eventTimeLabel: (eventName: string) => string;
    now: string;
    currentDirectionsLabel: string;
    sun: string;
    moon: string;
    altitude: string;
    locationResolvingLabel: string;
    elevationLabel: string;
    calculating: string;
    noInterval: string;
    intervalUnavailable: string;
    timelineEnded: string;
    timelinePrefix: string;
    timelineStartSuffix: string;
    moonPhaseLoading: string;
    lightPollutionLoadError: string;
    lightPollutionOutOfBounds: string;
    aboutDescription: string;
    guideHeading: string;
    keyboardNavigationDescription: string;
    featureGuideHeading: string;
    buttonHintsHeading: string;
    buttonHintsDescription: string;
    featureGuide: Record<
        | 'favorites'
        | 'comparison'
        | 'coordinates'
        | 'observationEvidence'
        | 'multiDay'
        | 'mobileMode'
        | 'mapControls'
        | 'radarOverlay'
        | 'lightPollutionOverlay'
        | 'cloudPlanning'
        | 'weatherSources'
        | 'weatherSnow'
        | 'units',
        { title: string; description: string }
    >;
    settingsGuideHeading: string;
    settingsHeading: string;
    minimizeScopeLabel: string;
    minimizeScopeStandard: string;
    minimizeScopeHideTimes: string;
    minimizeScopeHideSummary: string;
    minimizeScopeDescription: string;
    initialOverlayLabel: string;
    initialOverlayDescription: string;
    keepCurrentOverlayLabel: string;
    radarProviderLabel: string;
    radarProviderDescription: string;
    radarProviderLabels: Record<RadarProvider, string>;
    radarStatusLabels: Record<RadarOverlayStatus, string>;
    rainViewerDescription: string;
    radarOpacityLabel: string;
    radarOpacityDescription: string;
    lightPollutionOverlayLabel: string;
    enableLightPollutionLabel: string;
    disableLightPollutionLabel: string;
    lightPollutionOverlayDescription: string;
    lightPollutionOpacityLabel: string;
    lightPollutionOpacityDescription: string;
    lightPollutionOverlayStatuses: Record<LightPollutionOverlayStatus, string>;
    lineOpacityLabel: string;
    lineOpacityDescription: string;
    show600Label: (distance: string) => string;
    show600Description: (distance: string) => string;
    locationSearchHiddenNotice: string;
    hideLocationSearchLabel: string;
    hideLocationSearchDescription: string;
    locationApiKeyLabel: string;
    locationApiKeyPlaceholder: string;
    locationApiKeyDescription: string;
    locationApiKeySave: string;
    locationApiKeyClear: string;
    locationApiKeySaved: string;
    locationProviderLabels: Record<LocationProvider, string>;
    locationProviderDescriptions: Record<LocationProvider, string>;
    locationProviderApplyLabels: Record<LocationProvider, string>;
    aboutHeading: string;
    aboutAuthorLabel: string;
    aboutVersionLabel: string;
    aboutCurrentVersionDateLabel: string;
    aboutLinksLabel: string;
    aboutFeedbackLabel: string;
    aboutFeedbackHint: string;
    feedbackGuideHint: string;
    aboutGithubLabel: string;
    aboutIssuesLabel: string;
    aboutStarLabel: string;
    aboutStarHint: string;
    aboutXiaohongshuLabel: string;
    aboutXiaohongshuHint: string;
    supportGuideHint: string;
    aboutUpdateChecking: string;
    aboutUpdateCurrent: string;
    aboutUpdateAvailable: string;
    aboutBetaAvailable: string;
    aboutUpdateError: string;
    aboutUpdateRetry: string;
    aboutUpdateNotesUnavailable: string;
    aboutUpdateNotesRetry: string;
    aboutUpdateNotesRetrying: string;
    aboutCopyLatestPluginLink: (version: string) => string;
    aboutPluginLinkCopied: (version: string) => string;
    aboutPluginLinkCopyError: string;
    aboutUpdateTypeLabels: Record<UpdateNoteKind, string>;
    weatherLoadError: string;
    timeZoneLoadError: string;
    timeZoneInvalidError: string;
    astronomyLoadError: string;
    weatherLegend: Record<
        | 'heading'
        | 'cloud'
        | 'cloudDescription'
        | 'temperature'
        | 'dewPoint'
        | 'humidity'
        | 'humidityDescription'
        | 'precipitation'
        | 'windSpeed'
        | 'windDirection'
        | 'windDirectionDescription'
        | 'visibility'
        | 'aerosolAod'
        | 'aerosolAodDescription'
        | 'celestialEvents'
        | 'celestialEventsDescription',
        string
    > & {
        temperatureDescription: (unit: TemperatureUnit) => string;
        dewPointDescription: (unit: TemperatureUnit) => string;
        precipitationDescription: (
            warning: string,
            danger: string,
            unit: PrecipitationUnit,
        ) => string;
        windSpeedDescription: (
            warning: string,
            danger: string,
            unit: WindUnit,
            beaufort: boolean,
        ) => string;
        visibilityDescription: (unit: DistanceUnit) => string;
    };
    events: Record<DirectionEvent, string>;
    timeline: Record<string, string>;
    intervals: Record<AstronomyInterval['kind'], string>;
    legend: Record<string, string>;
    phases: string[];
}> = defineMessages({
    zh: {
        dateLabel: '观测日期',
        eventSelectorLabel: '选择日月或银心事件',
        eventButtonTitles: {
            all: '显示全部日月事件方位线',
            sunrise: '只显示日出方位线',
            sunset: '只显示日落方位线',
            moonrise: '只显示月升方位线',
            moonset: '只显示月落方位线',
        },
        languageLabel: '显示语言',
        followWindyLanguageLabel: '跟随 Windy',
        languageLoadingLabel: '正在切换语言…',
        languageLoadErrorLabel: '语言暂时无法加载，请重新选择后重试。',
        collapsePanelLabel: '收起为方位线模式',
        expandCompactPanelLabel: '展开面板',
        expandPanelLabel: '全屏显示',
        restorePanelLabel: '恢复小窗口',
        fitDirectionLinesLabel: distance => `完整显示 ${distance} 方位线`,
        restoreSearchZoomLabel: '回到搜索定位缩放',
        enableRadarOverlayLabel: '开启气象雷达叠加',
        showSkyChartLabel: '显示天空盘',
        hideSkyChartLabel: '隐藏天空盘',
        showSkyChartDescription: '控制天文视图的天空盘显示，与窗口栏首个按钮同步，并记住选择。',
        disableRadarOverlayLabel: '关闭气象雷达叠加',
        panelIntro: '日月关键时刻、各事件前后 30 分钟的方位线和夜间观测时段。',
        sunMoonPanelLabel: '日月信息面板',
        summaryViewsLabel: '日月信息视图',
        astronomyPanelLabel: (date, isToday) => isToday ? '今日天文时段' : `${date}天文时段`,
        currentMoonPhaseLabel: '月相',
        astronomyEventsLabel: (date, isToday) => isToday ? '今日天文事件' : `${date}天文事件`,
        nightObservationWindowsLabel: '夜间观测时段',
        observationEvidenceLabel: '观测时段天气证据',
        observationEvidenceLoading: '正在匹配时段天气…',
        observationEvidenceOutsideRange: '当前五天预报未覆盖该日期',
        observationEvidenceMissing: '该时段暂无预报数据',
        observationEvidencePartial: '当前预报仅覆盖部分时段',
        observationEvidenceUnavailable: '观测天气暂不可用',
        observationMetricLabels: {
            totalCloudPercent: '云量',
            precipMm: '降水',
            visibilityKm: '能见度',
        },
        mapLegendLabel: '地图图例',
        eventDirectionLinesLabel: event => `${event}方向线数据`,
        favoriteLocationsLabel: '收藏地点',
        locationCopyLabel: location => `${location}，复制经纬度`,
        favoriteLocationsCountLabel: count => `打开收藏地点，共 ${count} 个`,
        saveCurrentLocationFavoriteLabel: '收藏当前地点',
        removeCurrentLocationFavoriteLabel: '取消收藏当前地点',
        pinCurrentLocationLabel: '钉住当前地点',
        unpinCurrentLocationLabel: '取消钉住当前地点',
        eventTab: '天文',
        weatherTab: '天气',
        guideTab: '说明',
        settingsTab: '设置',
        aboutTab: '关于',
        diagnosticTitle: '查看诊断信息',
        diagnosticHint: '报告包含版本、运行环境、加载状态和脱敏错误。可复制后随问题反馈发送；不包含机位坐标、收藏或 API Key。',
        diagnosticCopy: '复制诊断信息',
        diagnosticCopied: '已复制',
        diagnosticCopyError: '复制失败，请选择文本手动复制',
        diagnosticStartupFailed: '插件未能完成初始化。请复制诊断信息并反馈，关闭后可重新打开。',
        aboutTabUpdateBadge: '新',
        aboutTabUpdateLabel: version => `关于，发现新版本 ${version}`,
        retry: '重试',
        eventTimeLabel: eventName => `${eventName}时间`,
        now: '现在',
        currentDirectionsLabel: '当前太阳和月亮方位',
        sun: '太阳',
        moon: '月亮',
        altitude: '∠',
        locationResolvingLabel: '地点解析中…',
        elevationLabel: '海拔',
        calculating: '正在计算…',
        noInterval: '所选日期无可用时段',
        intervalUnavailable: '暂不可用',
        timelineEnded: '今日天文时段已结束',
        timelinePrefix: '距离',
        timelineStartSuffix: '开始还有',
        moonPhaseLoading: '月相计算中',
        lightPollutionLoadError: '无法取得光污染数据，请稍后重试。',
        lightPollutionOutOfBounds: '该地点超出光污染数据范围（南纬 65° 至北纬 75°）。',
        aboutDescription: '太阳事件线使用实线，月升/月落事件线使用虚线。每个事件包含前 30 分钟、事件时刻和后 30 分钟三个方位。',
        guideHeading: '地图说明',
        keyboardNavigationDescription: '桌面标题返回按钮支持键盘聚焦；云层功能菜单用方向键选择、Enter 确认、Escape 关闭。横向表格可聚焦后使用键盘滚动。',
        featureGuideHeading: '功能说明',
        buttonHintsHeading: '按钮提示',
        buttonHintsDescription: '将鼠标停留在图标或紧凑型按钮上片刻，可查看该按钮的功能说明；按钮的键盘和屏幕阅读器名称保持一致。',
        featureGuide: {
            multiDay: {
                title: '多日总览',
                description: '天文 → 多日总览：查看 7 天窗口与天气，或按月度天文选日期。选择窗口进入单日事件。',
            },
            cloudPlanning: {
                title: '云层遮挡与时间规划',
                description: '云高支持预报云底、云量剖面、温湿剖面或手动海拔。单层显示最低检出层，分层按离地高度归类；温湿剖面是估算，卫星图使用独立实况时间。',
            },
            weatherSources: {
                title: '天气数据源与模型',
                description: '天气表、观测时段与收藏对比共用所选数据源和模型。云高与地图云图来自 Windy，AOD 来自 CAMS；Windy 能见度由 Open-Meteo 补充。AOD 与补充能见度独立加载，天气表可分别重试失败项；Open-Meteo 天气保留所选模型的能见度。收藏对比保留已取得的单项数据，失败项显示「加载失败」，用「刷新对比」重新加载整个对比。缺测仍为未知。',
                supplementRetry: '天气表和 7 天总览的 Open-Meteo 提示也支持单独重试补充雪况。',
            },
            units: {
                title: '显示单位',
                description: '温度、风速、降水、距离和海拔跟随 Windy 单位设置。手动云高输入使用当前海拔单位；离地云底与计算海拔分别标注，不能混用。',
            },
            weatherSnow: {
                title: '降雪与积雪',
                description: 'Open-Meteo 显示前一小时的新降雪和该时刻的地面积雪深度（cm）。',
                supplement: 'Windy 用雪水当量估算新雪厚度（1 mm ≈ 1 cm），地面积雪深度由 Open-Meteo 补充。',
                classification: '雪水当量连续覆盖 24 小时时，按国标显示降雪等级。',
            },

            favorites: {
                title: '收藏地点',
                description: '使用书签按钮收藏或取消收藏当前地点；列表显示距离、海拔和光污染，并支持按距离、收藏时间、海拔或光污染排序。',
            },
            comparison: {
                title: '收藏地点对比',
                description: '从收藏中选择 2–5 个地点，按整天、目标窗口或自选时段对比。目标可选无月、银河或日落前后各一小时；展开条件变化查看原始云量、风速与累计降水。',
            },
            coordinates: {
                title: '坐标精确定位',
                description: '在搜索下拉中选择 WGS84 或 GCJ-02，分别输入纬度和经度；GCJ-02 会自动转换为 Windy 使用的 WGS84。不用搜索时可点击“隐藏”，在设置中关闭“隐藏地点搜索框”即可恢复。',
            },
            observationEvidence: {
                title: '观测时段证据',
                description: '无月和银河时段同步显示综合云量、降水和能见度，用当前选择的数据源和预报模型补充观测条件依据。',
            },
            mobileMode: {
                title: '移动端方位线模式',
                description: '收起面板默认保留搜索、日期、事件、实时方位和所选日期的事件时间。在设置的“最小化范围”中可隐藏事件时间栏，或同时隐藏事件时间栏与地点日月栏。展开后恢复完整内容，并记住方位线模式或小窗口的选择。',
            },
            mapControls: {
                title: '地图视图按钮',
                description: '标题栏或移动端窗口上方的“−”用于缩放到完整方位线范围，“+”用于恢复搜索地点的详细缩放级别；在云层 Tab 中分别显示全部参考线或聚焦地平线与遮蔽交点。',
            },
            radarOverlay: {
                title: '气象雷达叠加',
                description: '使用标题栏或移动端窗口上方的降雨云按钮快速开关 RainViewer；开启后按钮高亮，雷达跟随 Windy 时间条切换，不透明度可在设置中调整。回波按中央气象台分段色阶显示，数据来源仍为 RainViewer，回波范围和更新时间可能与 Windy 原生雷达不同。',
            },
            lightPollutionOverlay: {
                title: '光污染地图',
                description: '使用降雨云图标旁的星光按钮开关 Lorenz 2025 天空亮度图层。默认关闭、不透明度 50%，开关和不透明度会记住选择；在设置中调整、查看加载状态或重试。覆盖南纬 65° 至北纬 75°，年度模型不随天气时间轴变化，不能代表实时观测或实测 Bortle 等级。点选机位仍可查看 SQM 与估算 Bortle。',
            },
        },
        settingsGuideHeading: '设置说明',
        settingsHeading: '插件设置',
        minimizeScopeLabel: '最小化范围',
        minimizeScopeStandard: '默认：保留时间栏与地点日月栏',
        minimizeScopeHideTimes: '更小：隐藏时间栏',
        minimizeScopeHideSummary: '最小：同时隐藏时间栏与地点日月栏',
        minimizeScopeDescription: '控制手机或平板点击最小化按钮后隐藏的内容，展开后恢复完整显示。设置会保存在当前浏览器。',
        initialOverlayLabel: '打开插件时的图层',
        initialOverlayDescription: '仅列出插件支持且当前 Windy 提供的图层。选择后立即切换到对应 Windy 图层，并在以后打开插件时继续使用；选择“保持 Windy 当前图层”则不自动切换。设置会保存在当前浏览器。',
        keepCurrentOverlayLabel: '保持 Windy 当前图层',
        radarProviderLabel: '叠加雷达数据',
        lightPollutionOverlayLabel: '光污染地图',
        enableLightPollutionLabel: '开启光污染地图',
        disableLightPollutionLabel: '关闭光污染地图',
        lightPollutionOverlayDescription: 'Lorenz · 2025 天空亮度模型，与机位查询同源；不随天气时间轴变化。',
        lightPollutionOpacityLabel: '光污染地图不透明度',
        lightPollutionOpacityDescription: '0% 完全透明，100% 完全不透明。降低不透明度可看清底图；设置保存在当前浏览器。',
        lightPollutionOverlayStatuses: {
            disabled: '光污染图层已关闭',
            transparent: '光污染图层已开启，当前完全透明（0%）',
            loading: '正在加载光污染图层…',
            ready: '光污染图层已加载',
            'out-of-range': '地图中心超出覆盖范围（65°S–75°N）',
            error: '光污染图层加载失败，请重试。',
        },
        radarProviderDescription: '窗口雷达按钮与此设置同步，任一处都可直接开关；开启后会在当前 Windy 图层上叠加 RainViewer，并跟随时间条切换时次。设置仅保存在当前浏览器。',
        radarProviderLabels: {
            none: '不叠加',
            rainviewer: 'RainViewer（无需 Key）',
        },
        radarStatusLabels: {
            disabled: '雷达叠加已关闭',
            loading: '正在加载雷达图层…',
            ready: '雷达图层已加载',
            'out-of-range': '当前 Windy 时间超出第三方雷达可用范围',
            error: '雷达图层加载失败，请检查网络',
        },
        rainViewerDescription: 'RainViewer 使用无需 Key 的公共接口并按中央气象台色阶显示；拖动 Windy 底部时间条可切换可用历史帧。',
        radarOpacityLabel: '雷达图层不透明度',
        radarOpacityDescription: '实时调整第三方雷达图层的显示强度。0% 为完全透明，100% 为完全不透明。设置会保存在当前浏览器。',
        lineOpacityLabel: '线条不透明度',
        lineOpacityDescription: '调整地图上全部日月方位线、银心视线及云层参考线的显示强度。设置会保存在当前浏览器。',
        show600Label: distance => `显示 ${distance} 点`,
        show600Description: distance => `开启后事件方向线会延伸到 ${distance}，并在该距离增加一个参考点。设置会保存在当前浏览器。`,
        locationSearchHiddenNotice: '地点搜索已隐藏，可在设置中关闭“隐藏地点搜索框”重新显示。',
        hideLocationSearchLabel: '隐藏地点搜索框',
        hideLocationSearchDescription: '开启后不再显示面板顶部的名称和经纬度搜索；已保存的地图 API Key 不会清除。设置会保存在当前浏览器。',
        locationApiKeyLabel: '中国地点搜索 API Key',
        locationApiKeyPlaceholder: '请输入 API Key',
        locationApiKeyDescription: '可配置高德、百度和腾讯，并在搜索框中切换。各 Key 仅保存在当前浏览器。',
        locationApiKeySave: '保存',
        locationApiKeyClear: '清除',
        locationApiKeySaved: '已保存',
        locationProviderLabels: {
            amap: '高德 Web 服务 API Key',
            baidu: '百度 JavaScript API Key',
            tencent: '腾讯 WebService API Key',
        },
        locationProviderDescriptions: {
            amap: '用于高德输入提示，GCJ-02 结果会转换为 Windy 使用的坐标。',
            baidu: '用于百度 JSAPI 4.0 地点检索，BD-09 结果会转换为 Windy 使用的坐标。',
            tencent: '用于腾讯关键词输入提示，GCJ-02 结果会转换为 Windy 使用的坐标。',
        },
        locationProviderApplyLabels: {
            amap: '申请高德 Key',
            baidu: '申请百度 Key',
            tencent: '申请腾讯 Key',
        },
        aboutHeading: '关于插件',
        aboutAuthorLabel: '作者',
        aboutVersionLabel: '版本',
        aboutCurrentVersionDateLabel: '更新日期',
        aboutLinksLabel: '项目链接',
        aboutFeedbackLabel: '反馈与建议',
        aboutFeedbackHint: '报告 Bug、提出功能建议或其他反馈',
        feedbackGuideHint: '在「关于 → 反馈与建议」提交 Bug、功能建议或其他反馈，请填写插件版本。',
        aboutGithubLabel: 'GitHub',
        aboutIssuesLabel: 'Issues',
        aboutStarLabel: 'Star',
        aboutStarHint: '喜欢这个插件的话，欢迎在 GitHub 给一个 Star。',
        aboutXiaohongshuLabel: '小红书',
        aboutXiaohongshuHint: '在小红书关注我',
        supportGuideHint: '如果插件对你有帮助，可在「关于」通过爱发电自愿打赏，支持后续开发与维护，也可通过小红书入口关注作者。',
        aboutUpdateChecking: '正在检查新版本…',
        aboutUpdateCurrent: '暂无新版本。',
        aboutUpdateAvailable: '发现新版本',
        aboutBetaAvailable: '测试版更新预览',
        aboutUpdateError: '暂时无法检查版本。',
        aboutUpdateRetry: '重试',
        aboutUpdateNotesUnavailable: '版本更新说明暂时无法加载。',
        aboutUpdateNotesRetry: '重新加载更新说明',
        aboutUpdateNotesRetrying: '正在重新加载…',
        aboutCopyLatestPluginLink: version => `复制 ${version} 插件链接`,
        aboutPluginLinkCopied: version => `已复制 ${version} 插件链接`,
        aboutPluginLinkCopyError: '复制失败，请重试',
        aboutUpdateTypeLabels: {
            new: '新增',
            improved: '优化',
            fixed: '修复',
        },
        weatherLoadError: '无法取得天气模式数据，请稍后重试。',
        timeZoneLoadError: '无法取得观察点时区，请稍后重试。',
        timeZoneInvalidError: 'Windy 返回的观察点时区无效，请稍后重试。',
        astronomyLoadError: '日月方位计算失败，请稍后重试。',
        weatherLegend: {
            heading: '天气图例',
            cloud: '云量',
            cloudDescription: '白色填充越高，云量越多；综合云量表示整体遮挡，高、中、低云表示云层高度。',
            temperature: '气温',
            temperatureDescription: unit => `颜色从低温到高温变化，数字单位为 ${unit}。`,
            dewPoint: '露点',
            dewPointDescription: unit => `绿色不易结露，黄色需要留意，红色容易结露；数字单位为 ${unit}。`,
            humidity: '湿度',
            humidityDescription: '湿度越高，越需要留意结露。',
            precipitation: '降水量',
            precipitationDescription: (warning, danger, unit) =>
                `黄色低于 ${warning} ${unit}，橙色为 ${warning}–${danger} ${unit}，红色高于 ${danger} ${unit}。`,
            windSpeed: '风速',
            windSpeedDescription: (warning, danger, unit, beaufort) =>
                `绿色不超过 ${warning} ${unit}，黄色为高于 ${warning} 至 ${danger} ${unit}，红色高于 ${danger} ${unit}。${beaufort ? 'Windy 使用 bft 时，单元格同时显示 bft/m/s，颜色按精确 m/s 判断。' : ''}`,
            windDirection: '风向',
            windDirectionDescription: '箭头指向风的来向。',
            visibility: '能见度',
            visibilityDescription: unit => `示例数字的单位为 ${unit}。数值越大，远处空气通常越通透。`,
            aerosolAod: '气溶胶 AOD',
            aerosolAodDescription: 'AOD 为 550 nm 全大气柱气溶胶光学厚度；从左到右依次为很低、较低、偏高、较高。数值越低，气溶胶对光的衰减通常越弱，但不能直接换算为能见度。两项由 Open-Meteo 提供，其中 AOD 使用 CAMS 数据，不随 EC、GFS 或 ICON 切换。',
            celestialEvents: '日月升落时间',
            celestialEventsDescription: '太阳和月亮图标用于区分天体；↑ 表示升起，↓ 表示落下，时间为观察点当地时间。',
        },
        events: {
            all: '全部',
            sunrise: '日出',
            sunset: '日落',
            moonrise: '月升',
            moonset: '月落',
        },
        timeline: {
            dawn: '蓝调',
            sunrise: '日出',
            sunset: '日落',
            moonrise: '月升',
            moonset: '月落',
        },
        intervals: {
            'moonless-night': '无月黑夜',
            'milky-way': '银河时段',
        },
        legend: {
            origin: '用户位置',
            sunBefore: '太阳前 30m',
            sunEvent: '太阳事件时刻',
            sunAfter: '太阳后 30m',
            moonBefore: '月亮前 30m',
            moonEvent: '月亮事件时刻',
            moonAfter: '月亮后 30m',
            currentSun: '当前太阳方位',
            currentMoon: '当前月亮方位',
        },
        phases: ['新月', '娥眉月', '上弦月', '盈凸月', '满月', '亏凸月', '下弦月', '残月'],
    },
    en: {
        dateLabel: 'Date',
        eventSelectorLabel: 'Choose event',
        eventButtonTitles: {
            all: 'Show all Sun and Moon direction lines',
            sunrise: 'Show only sunrise direction lines',
            sunset: 'Show only sunset direction lines',
            moonrise: 'Show only moonrise direction lines',
            moonset: 'Show only moonset direction lines',
        },
        languageLabel: 'Display language',
        followWindyLanguageLabel: 'Follow Windy',
        languageLoadingLabel: 'Changing language…',
        languageLoadErrorLabel: 'This language could not be loaded. Select it again to retry.',
        collapsePanelLabel: 'Collapse to direction-line mode',
        expandCompactPanelLabel: 'Expand panel',
        expandPanelLabel: 'Show fullscreen',
        restorePanelLabel: 'Restore compact window',
        fitDirectionLinesLabel: localized((t, distance: string) => t("Fit {{0}} direction lines", distance)),
        restoreSearchZoomLabel: 'Restore search-location zoom',
        enableRadarOverlayLabel: 'Enable radar overlay',
        showSkyChartLabel: 'Show sky chart',
        hideSkyChartLabel: 'Hide sky chart',
        showSkyChartDescription: 'Show the sky chart in the Astro view. This setting stays synchronized with the first window button and remembers your choice.',
        disableRadarOverlayLabel: 'Disable radar overlay',
        panelIntro: 'Key sun and moon times, direction lines 30m before and after each event, and night observing windows.',
        sunMoonPanelLabel: 'Sun and moon information panel',
        summaryViewsLabel: 'Sun and moon information views',
        astronomyPanelLabel: localized((t, date: string, isToday: boolean) => isToday ? t("Today’s astronomy windows") : t("Astronomy windows for {{0}}", date)),
        currentMoonPhaseLabel: 'Moon phase',
        astronomyEventsLabel: localized((t, date: string, isToday: boolean) => isToday ? t("Today’s astronomy events") : t("Astronomy events for {{0}}", date)),
        nightObservationWindowsLabel: 'Night observing windows',
        observationEvidenceLabel: 'Weather evidence for the observing window',
        observationEvidenceLoading: 'Matching forecast to this window…',
        observationEvidenceOutsideRange: 'This date is outside the current five-day forecast',
        observationEvidenceMissing: 'No forecast data is available for this window',
        observationEvidencePartial: 'The current forecast covers only part of this window',
        observationEvidenceUnavailable: 'Observing weather is unavailable',
        observationMetricLabels: {
            totalCloudPercent: 'Clouds',
            precipMm: 'Precip.',
            visibilityKm: 'Visibility',
        },
        mapLegendLabel: 'Map legend',
        eventDirectionLinesLabel: localized((t, event: string) => t("{{0}} direction-line data", event)),
        favoriteLocationsLabel: 'Favorite locations',
        locationCopyLabel: localized((t, location: string) => t("{{0}}. Copy coordinates", location)),
        favoriteLocationsCountLabel: localized((t, count: number) => t("Open {{0}} favorite locations", count)),
        saveCurrentLocationFavoriteLabel: 'Save current location',
        removeCurrentLocationFavoriteLabel: 'Remove current location from favorites',
        pinCurrentLocationLabel: 'Pin current location',
        unpinCurrentLocationLabel: 'Unpin current location',
        eventTab: 'Astro',
        weatherTab: 'Weather',
        guideTab: 'Guide',
        settingsTab: 'Settings',
        aboutTab: 'About',
        diagnosticTitle: 'View diagnostics',
        diagnosticHint: 'The report includes the version, environment, loading states and sanitized errors. Copy it to include with your issue report. It excludes location coordinates, favorites and API keys.',
        diagnosticCopy: 'Copy diagnostics',
        diagnosticCopied: 'Copied',
        diagnosticCopyError: 'Copy failed. Select and copy the text manually.',
        diagnosticStartupFailed: 'The plugin could not finish initializing. Copy the diagnostics to report the problem. Close and reopen to try again.',
        aboutTabUpdateBadge: 'NEW',
        aboutTabUpdateLabel: localized((t, version: string) => t("About, version {{0}} is available", version)),
        retry: 'Retry',
        eventTimeLabel: localized((t, eventName: string) => t("{{0}} time", eventName)),
        now: 'Now',
        currentDirectionsLabel: 'Current sun and moon directions',
        sun: 'Sun',
        moon: 'Moon',
        altitude: '∠',
        locationResolvingLabel: 'Resolving place…',
        elevationLabel: 'Elevation',
        calculating: 'Calculating…',
        noInterval: 'No window on the selected date',
        intervalUnavailable: 'Unavailable',
        timelineEnded: 'Today’s astronomy windows have ended',
        timelinePrefix: '',
        timelineStartSuffix: 'starts in',
        moonPhaseLoading: 'Calculating phase',
        lightPollutionLoadError: 'Unable to load light pollution data. Please try again.',
        lightPollutionOutOfBounds: 'This location is outside atlas coverage (65°S to 75°N).',
        aboutDescription: 'Solar event lines are solid; moonrise and moonset lines are dashed. Each event includes directions 30m before, at the event, and 30m after.',
        guideHeading: 'Map guide',
        keyboardNavigationDescription: 'Focus the desktop title back button with the keyboard. In the cloud function menu, use arrow keys to choose, Enter to confirm and Escape to close. Focus horizontal tables to scroll with the keyboard.',
        featureGuideHeading: 'Feature guide',
        buttonHintsHeading: 'Button hints',
        buttonHintsDescription: 'Pause the pointer over an icon or compact control to see what it does. The same name is also exposed to keyboard and screen-reader users.',
        featureGuide: {
            multiDay: {
                title: 'Multi-day overview',
                description: 'Astro → Multi-day overview: seven days of windows and weather, or monthly astronomy. Choose a window to open single-day events.',
            },
            cloudPlanning: {
                title: 'Cloud planning and time controls',
                description: 'Choose forecast base, cloud-cover profile, temperature/dew-point profile or manual altitude. Single mode uses the lowest detected layer; layered mode groups by height above ground. Profiles are estimates; satellite images use their own observation time.',
            },
            weatherSources: {
                title: 'Weather sources and models',
                description: 'Weather, observing windows and comparisons share the selected source and model. Cloud heights and map clouds use Windy; AOD uses CAMS. AOD and supplementary Windy visibility load independently and can be retried separately in the weather table. Open-Meteo weather retains model visibility. Comparisons retain available metrics, mark failed ones as Load failed and use Refresh comparison to reload the entire comparison. Missing values remain unknown.',
                supplementRetry: 'The Open-Meteo notice in Weather and the seven-day overview also lets you retry supplementary snow data on its own.',
            },
            units: {
                title: 'Display units',
                description: 'Temperature, wind, precipitation, distance and elevation follow Windy preferences. Manual cloud heights use the current elevation unit. Cloud base above ground and cloud altitude above sea level are labeled separately and must not be confused.',
            },
            weatherSnow: {
                title: 'Snowfall and snow depth',
                description: 'Open-Meteo shows new snow in the preceding hour and ground snow depth at the indicated time (cm).',
                supplement: 'Windy estimates new snow from snow water equivalent (1 mm ≈ 1 cm). Open-Meteo supplies ground snow depth.',
                classification: 'Snow grades require 24 hours of snow water equivalent.',
            },

            favorites: {
                title: 'Favorite locations',
                description: 'Use the bookmark button to save or remove the current location. The list shows distance, elevation, and light pollution, with sorting by distance, recency, elevation, or light pollution.',
            },
            comparison: {
                title: 'Favorite location comparison',
                description: 'Choose Whole day, Target window or Custom period for 2–5 favorites. Targets: moonless, Milky Way or sunset ±1 hour. Expand original cloud, wind and precipitation samples.',
            },
            coordinates: {
                title: 'Exact coordinate location',
                description: 'Choose WGS84 or GCJ-02 from the search menu and enter latitude and longitude separately. GCJ-02 is converted to the WGS84 coordinates used by Windy. Use Hide to save space; turn off “Hide location search” in Settings to restore it.',
            },
            observationEvidence: {
                title: 'Observing-window evidence',
                description: 'Moonless and Milky Way windows now show total cloud cover, precipitation, and visibility from the selected weather source and forecast model.',
            },
            mobileMode: {
                title: 'Mobile direction-line mode',
                description: 'Collapsing keeps search, date, event, live directions, and daily event times by default. In Settings, Minimize scope can also hide event times, or both event times and the location / Sun / Moon row. Expanding restores all content. The direction-line or compact choice is remembered.',
            },
            mapControls: {
                title: 'Map view controls',
                description: 'Use “−” in the title bar or above the mobile window to fit the full direction-line range, and “+” to restore the detailed search-location zoom. In Clouds, these controls fit all cloud references or focus on the horizon and intersections.',
            },
            radarOverlay: {
                title: 'Weather radar overlay',
                description: 'Use the rain-cloud button in the title bar or above the mobile window to toggle RainViewer. The active button is highlighted, radar follows Windy’s timeline, and opacity is adjustable in Settings. Echoes use the China NMC stepped reflectivity palette; data still comes from RainViewer, so coverage and update times may differ from Windy’s native radar.',
            },
            lightPollutionOverlay: {
                title: 'Light pollution map',
                description: 'Use the sparkles button beside the rain-cloud icon to toggle the Lorenz 2025 sky brightness map. Defaults are off and 50% opacity; both settings remember your choices. Adjust opacity, check loading status or retry in Settings. Coverage is 65°S–75°N. This annual model is independent of the weather timeline and is neither a live observation nor measured Bortle. Selecting a location still shows SQM and estimated Bortle values.',
            },
        },
        settingsGuideHeading: 'Settings guide',
        settingsHeading: 'Plugin settings',
        minimizeScopeLabel: 'Minimize scope',
        minimizeScopeStandard: 'Default: keep event times and location / Sun / Moon',
        minimizeScopeHideTimes: 'Smaller: hide event times',
        minimizeScopeHideSummary: 'Smallest: hide event times and location / Sun / Moon',
        minimizeScopeDescription: 'Choose what the minimize button hides on phones and tablets. Expanding restores all content. This setting is saved in this browser.',
        initialOverlayLabel: 'Layer when opening the plugin',
        initialOverlayDescription: 'Lists layers supported by the plugin and available in Windy. Switch immediately and keep using the selected layer whenever the plugin opens. Choose “Keep Windy’s current layer” to leave it unchanged. This setting is saved in this browser.',
        keepCurrentOverlayLabel: 'Keep Windy’s current layer',
        radarProviderLabel: 'Radar data overlay',
        lightPollutionOverlayLabel: 'Light pollution map',
        enableLightPollutionLabel: 'Show light pollution map',
        disableLightPollutionLabel: 'Hide light pollution map',
        lightPollutionOverlayDescription: 'Lorenz · 2025 sky brightness model, matching the location query. Independent of the weather timeline.',
        lightPollutionOpacityLabel: 'Light pollution map opacity',
        lightPollutionOpacityDescription: '0% is transparent; 100% is opaque. Lower opacity reveals the base map. Saved in this browser.',
        lightPollutionOverlayStatuses: {
            disabled: 'Light pollution overlay is off',
            transparent: 'Light pollution overlay is on but fully transparent (0%)',
            loading: 'Loading light pollution overlay…',
            ready: 'Light pollution overlay loaded',
            'out-of-range': 'Map centre is outside coverage (65°S–75°N)',
            error: 'Light pollution overlay failed to load. Please retry.',
        },
        radarProviderDescription: 'The window radar button and this setting stay synchronized, and either one directly toggles the overlay. When enabled, RainViewer follows Windy’s timeline. The setting stays in this browser.',
        radarProviderLabels: {
            none: 'Off',
            rainviewer: 'RainViewer (no key required)',
        },
        radarStatusLabels: {
            disabled: 'Radar overlay is off',
            loading: 'Loading radar overlay…',
            ready: 'Radar overlay loaded',
            'out-of-range': 'The selected Windy time is outside the third-party radar range',
            error: 'Radar overlay failed to load. Check the network.',
        },
        rainViewerDescription: 'RainViewer uses its keyless public API and the NMC color scale. Drag Windy’s bottom timeline to switch between available historical frames.',
        radarOpacityLabel: 'Radar overlay opacity',
        radarOpacityDescription: 'Adjust the third-party radar layer immediately. 0% is fully transparent and 100% is fully opaque. This setting is saved in this browser.',
        lineOpacityLabel: 'Line opacity',
        lineOpacityDescription: 'Adjust all sun/moon bearings, galactic centre sightlines and cloud reference lines on the map. This setting is saved in this browser.',
        show600Label: localized((t, distance: string) => t("Show {{0}} point", distance)),
        show600Description: localized((t, distance: string) => t("When enabled, event direction lines extend to {{0}} and add a reference point there. This setting is saved in this browser.", distance)),
        locationSearchHiddenNotice: 'Location search hidden. Turn off “Hide location search” in Settings to show it again.',
        hideLocationSearchLabel: 'Hide location search',
        hideLocationSearchDescription: 'Hide place-name and coordinate search without removing saved map API keys. This setting is saved in this browser.',
        locationApiKeyLabel: 'China location search API keys',
        locationApiKeyPlaceholder: 'Enter API Key',
        locationApiKeyDescription: 'Configure Amap, Baidu, and Tencent, then switch providers in search. Keys stay in this browser.',
        locationApiKeySave: 'Save',
        locationApiKeyClear: 'Clear API key',
        locationApiKeySaved: 'Saved',
        locationProviderLabels: {
            amap: 'Amap Web Service API Key',
            baidu: 'Baidu JavaScript API Key',
            tencent: 'Tencent WebService API Key',
        },
        locationProviderDescriptions: {
            amap: 'Uses Amap input tips and converts GCJ-02 results to Windy coordinates.',
            baidu: 'Uses Baidu JSAPI 4.0 local search and converts BD-09 results to Windy coordinates.',
            tencent: 'Uses Tencent keyword suggestions and converts GCJ-02 results to Windy coordinates.',
        },
        locationProviderApplyLabels: {
            amap: 'Apply for Amap Key',
            baidu: 'Apply for Baidu Key',
            tencent: 'Apply for Tencent Key',
        },
        aboutHeading: 'About plugin',
        aboutAuthorLabel: 'Author',
        aboutVersionLabel: 'Version',
        aboutCurrentVersionDateLabel: 'Updated',
        aboutLinksLabel: 'Project links',
        aboutFeedbackLabel: 'Feedback',
        aboutFeedbackHint: 'Report a bug, suggest a feature, or share other feedback.',
        feedbackGuideHint: 'Use About → Feedback to report bugs, suggest features, or share other feedback. Include your plugin version.',
        aboutGithubLabel: 'GitHub',
        aboutIssuesLabel: 'Issues',
        aboutStarLabel: 'Star', // GitHub repository action; not the celestial object.
        aboutStarHint: 'If this plugin helps, please consider starring it on GitHub.',
        aboutXiaohongshuLabel: 'RedNote',
        aboutXiaohongshuHint: 'Follow me on Xiaohongshu (RedNote)',
        supportGuideHint: 'If this plugin helps, you can support its development and maintenance through the optional Afdian link in About, or follow the author on RedNote.',
        aboutUpdateChecking: 'Checking for a new version…',
        aboutUpdateCurrent: 'No new version is available.',
        aboutUpdateAvailable: 'New version available',
        aboutBetaAvailable: 'Beta update preview',
        aboutUpdateError: 'Unable to check for a new version.',
        aboutUpdateRetry: 'Retry',
        aboutUpdateNotesUnavailable: 'The user-facing update notes could not be loaded.',
        aboutUpdateNotesRetry: 'Reload update notes',
        aboutUpdateNotesRetrying: 'Reloading…',
        aboutCopyLatestPluginLink: localized((t, version: string) => t("Copy {{0}} plugin link", version)),
        aboutPluginLinkCopied: localized((t, version: string) => t("Copied {{0}} plugin link", version)),
        aboutPluginLinkCopyError: 'Copy failed. Try again.',
        aboutUpdateTypeLabels: {
            new: 'New',
            improved: 'Improved',
            fixed: 'Fixed',
        },
        weatherLoadError: 'Unable to load weather model data. Please try again.',
        timeZoneLoadError: 'Unable to load the observer time zone. Please try again.',
        timeZoneInvalidError: 'Windy returned an invalid observer time zone. Please try again.',
        astronomyLoadError: 'Unable to calculate sun and moon directions. Please try again.',
        weatherLegend: {
            heading: 'Weather legend',
            cloud: 'Cloud cover',
            cloudDescription: 'More white fill means more cloud. Total cover shows overall obstruction; high, medium, and low show cloud-layer height.',
            temperature: 'Temperature',
            temperatureDescription: localized((t, unit: TemperatureUnit) => t("Colors progress from colder to hotter. Values are in {{0}}.", unit)),
            dewPoint: 'Dew point',
            dewPointDescription: localized((t, unit: TemperatureUnit) => t("Green means lower condensation risk, yellow needs attention, and red means condensation is likely. Values are in {{0}}.", unit)),
            humidity: 'Humidity',
            humidityDescription: 'Higher humidity means a greater need to watch for condensation.',
            precipitation: 'Precipitation',
            precipitationDescription: localized((t, warning: string, danger: string, unit: PrecipitationUnit) => t("Yellow is below {{0}} {{1}}, orange is {{2}}–{{3}} {{4}}, and red is above {{5}} {{6}}.", warning, unit, warning, danger, unit, danger, unit)),
            windSpeed: 'Wind speed',
            windSpeedDescription: localized((t, warning: string, danger: string, unit: WindUnit, beaufort: boolean) => t("Green is up to {{0}} {{1}}, yellow is above {{2}} through {{3}} {{4}}, and red is above {{5}} {{6}}.{{7}}", warning, unit, warning, danger, unit, danger, unit, beaufort ? t(" When Windy uses bft, cells show bft/m/s together and colors use exact m/s.") : '')),
            windDirection: 'Wind direction',
            windDirectionDescription: 'The arrow points toward the direction the wind comes from.',
            visibility: 'Visibility',
            visibilityDescription: localized((t, unit: DistanceUnit) => t("Sample values are in {{0}}. Higher values usually mean clearer air over longer distances.", unit)),
            aerosolAod: 'Aerosol AOD',
            aerosolAodDescription: 'AOD is total-column aerosol optical depth at 550 nm. From left to right, the samples mean very low, low, elevated, and high. Lower values usually mean less light attenuation by aerosols, but AOD cannot be converted directly into visibility. AOD is supplied by Open-Meteo from CAMS independently of the EC, GFS, or ICON selection. Visibility follows the selected weather source as described above.',
            celestialEvents: 'Sun and moon rise/set times',
            celestialEventsDescription: 'Sun and moon icons identify the celestial body; ↑ means rise and ↓ means set. Times use the observer location\'s local time.',
        },
        events: {
            all: 'All',
            sunrise: 'Sunrise',
            sunset: 'Sunset',
            moonrise: 'Moonrise',
            moonset: 'Moonset',
        },
        timeline: {
            // Compact label for the blue-hour interval, not a selectable colour.
            dawn: 'Blue',
            sunrise: 'Sunrise',
            sunset: 'Sunset',
            moonrise: 'Moonrise',
            moonset: 'Moonset',
        },
        intervals: {
            'moonless-night': 'Moonless night',
            'milky-way': 'Milky Way',
        },
        legend: {
            origin: 'Observer',
            sunBefore: 'Sun -30m',
            sunEvent: 'Sun event',
            sunAfter: 'Sun +30m',
            moonBefore: 'Moon -30m',
            moonEvent: 'Moon event',
            moonAfter: 'Moon +30m',
            currentSun: 'Current sun',
            currentMoon: 'Current moon',
        },
        phases: ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'],
    },
});

export type PluginText = typeof translations[UiLanguage];
