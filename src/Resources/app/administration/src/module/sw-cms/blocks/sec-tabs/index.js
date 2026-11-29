import './component';
import './preview';

Shopware.Service('cmsService').registerCmsBlock({
    name: 'sec-tabs',
    category: 'sec-elements',
    label: 'secCmsElements.block.tabs',
    component: 'sw-cms-block-sec-tabs',
    previewComponent: 'sw-cms-preview-sec-tabs',
    defaultConfig: {
        marginBottom: '0px',
        marginLeft: '0px',
        marginRight: '0px',
        marginTop: '0px',
        sizingMode: 'full_width',
        customFields: {
            secCmsElementsTabs: [
                { slot: 'tab1', title: 'Tab 1' },
                { slot: 'tab2', title: 'Tab 2' },
            ],
            secCmsElementsNextIndex: 3,
        },
    },
    slots: {
        tab1: 'text',
        tab2: 'text',
    },
});
