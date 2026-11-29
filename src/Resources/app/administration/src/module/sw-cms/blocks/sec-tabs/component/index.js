import template from './sw-cms-block-sec-tabs.html.twig';
import './sw-cms-block-sec-tabs.scss';

const { deepCopyObject } = Shopware.Utils.object;

Shopware.Component.register('sw-cms-block-sec-tabs', {
    template,

    inject: ['cmsService', 'repositoryFactory'],

    props: {
        block: {
            type: Object,
            required: true,
        },
    },

    data() {
        return {
            activeSlotName: 'tab1',
        };
    },

    computed: {
        tabs() {
            const configured = this.block.customFields?.secCmsElementsTabs;
            const available = this.block.slots || [];

            if (Array.isArray(configured) && configured.length) {
                return configured.filter((tab) => available.some((slot) => slot.slot === tab.slot));
            }

            return available.map((slot, index) => ({
                slot: slot.slot,
                title: `${this.$tc('secCmsElements.tabs.tabPrefix')} ${index + 1}`,
            }));
        },

        activeTab() {
            return this.tabs.find((tab) => tab.slot === this.activeSlotName) || this.tabs[0] || null;
        },

        activeSlot() {
            if (!this.activeTab) {
                return null;
            }

            return this.block.slots.find((slot) => slot.slot === this.activeTab.slot) || null;
        },

        preserveHeight() {
            return this.block.customFields?.secCmsElementsPreserveHeight === true;
        },

        canRemoveTab() {
            return this.tabs.length > 1;
        },
    },

    methods: {
        // Assign a fresh object because cms_block.customFields must be marked dirty for DAL persistence.
        saveTabs(tabs, nextIndex) {
            this.block.customFields = {
                ...(this.block.customFields || {}),
                secCmsElementsTabs: tabs,
                secCmsElementsNextIndex: nextIndex,
            };
        },

        updatePreserveHeight(value) {
            this.block.customFields = {
                ...(this.block.customFields || {}),
                secCmsElementsPreserveHeight: value === true,
            };
        },

        setActiveTab(slotName) {
            this.activeSlotName = slotName;
        },

        updateTabName(slotName, title) {
            const nextTabs = this.tabs.map((tab) => {
                if (tab.slot !== slotName) {
                    return { ...tab };
                }

                return { ...tab, title };
            });

            this.saveTabs(nextTabs, this.getNextIndex());
        },

        getNextIndex() {
            const currentNext = Number(this.block.customFields?.secCmsElementsNextIndex) || 3;
            const largestSlotIndex = Math.max(0, ...this.block.slots.map((slot) => {
                const match = /^tab(\d+)$/.exec(slot.slot);
                return match ? Number(match[1]) : 0;
            }));

            return Math.max(currentNext, largestSlotIndex + 1);
        },

        addTab() {
            const index = this.getNextIndex();
            const slotName = `tab${index}`;
            const slot = this.repositoryFactory.create('cms_slot').create();
            slot.blockId = this.block.id;
            slot.slot = slotName;
            const textElement = this.cmsService.getCmsElementRegistry().text;
            slot.type = 'text';
            slot.config = deepCopyObject(textElement.defaultConfig || {});
            slot.data = deepCopyObject(textElement.defaultData || {});
            slot.locked = false;

            this.block.slots.add(slot);
            this.saveTabs(
                [...this.tabs, { slot: slotName, title: `${this.$tc('secCmsElements.tabs.tabPrefix')} ${index}` }],
                index + 1,
            );
            this.activeSlotName = slotName;
        },

        removeTab() {
            if (!this.canRemoveTab || !this.activeTab || !this.activeSlot) {
                return;
            }

            const removeName = this.activeTab.slot;
            const nextTabs = this.tabs.filter((tab) => tab.slot !== removeName);
            this.block.slots.remove(this.activeSlot.id);
            this.saveTabs(nextTabs, this.getNextIndex());
            this.activeSlotName = nextTabs[0].slot;
        },
    },
});
