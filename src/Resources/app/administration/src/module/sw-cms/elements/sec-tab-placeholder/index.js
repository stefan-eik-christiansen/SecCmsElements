import template from './sw-cms-el-sec-tab-placeholder.html.twig';

Shopware.Component.register('sw-cms-el-sec-tab-placeholder', {
    template,
});

Shopware.Component.register('sw-cms-el-preview-sec-tab-placeholder', {
    template,
});

// Hidden from the general CMS element picker; only the Tabs block uses it.
Shopware.Service('cmsService').registerCmsElement({
    name: 'sec-tab-placeholder',
    label: 'secCmsElements.tabs.empty',
    component: 'sw-cms-el-sec-tab-placeholder',
    previewComponent: 'sw-cms-el-preview-sec-tab-placeholder',
    defaultConfig: null,
    hidden: true,
});
