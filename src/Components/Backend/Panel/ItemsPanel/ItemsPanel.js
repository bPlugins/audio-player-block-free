import { __, sprintf } from '@wordpress/i18n';
import { PanelBody, PanelRow, Button, Dashicon } from '@wordpress/components';

import Sortable from './Sortable';
import { copyIcon } from '../../../../utils/icons';

const ItemsPanel = (properties) => {
	const { attributes, setAttributes, clientId, arrKey, newItem, ItemSettings, itemLabel = 'Item', activeIndex, setActiveIndex, design = 'single', premiumProps, ...restProps } = properties;
	const items = attributes[arrKey];

	const addNewItem = () => {
		setAttributes({ [arrKey]: [...items, newItem] });

		setActiveIndex && setActiveIndex(items.length);
	};

	const duplicateItem = (e, index) => {
		e.preventDefault();

		setAttributes({ [arrKey]: [...items.slice(0, index), { ...items[index] }, ...items.slice(index)] });

		setActiveIndex && setActiveIndex(index + 1);
	}

	const removeItem = (e, index) => {
		e.preventDefault();

		setAttributes({ [arrKey]: [...items.slice(0, index), ...items.slice(index + 1)] });

		setActiveIndex && setActiveIndex(0 === index ? 0 : index - 1);
	}

	const props = {
		attributes,
		setAttributes,
		clientId,
		arrKey,
		ItemSettings,
		removeItem,
		duplicateItem,
		itemLabel,
		setActiveIndex,
		premiumProps,
		...restProps
	}

	const itemProps = { attributes, setAttributes, clientId, arrKey, setActiveIndex, premiumProps }

	return <>
		{'single' === design && undefined !== activeIndex && <>
			<h3 className='bplItemTitle'>{items?.[activeIndex]?.title}</h3>

			<ItemSettings {...itemProps} index={activeIndex} />

			<ItemAction items={items} index={activeIndex} duplicateItem={duplicateItem} removeItem={removeItem} />
		</>}

		{'all' === design && items.map((item, index) => {
			return <PanelBody key={index} className='bPlPanelBody itemPanelBody' title={item.title} initialOpen={0 !== index ? false : true}>
				<ItemSettings {...itemProps} index={index} />

				<ItemAction items={items} index={index} duplicateItem={duplicateItem} removeItem={removeItem} />
			</PanelBody>
		})}

		{'sortable' === design && <Sortable {...props} />}

		<div className='addItem mt15'>
			<Button label={sprintf(__('Add New %s', 'audio-player-block'), itemLabel)} onClick={addNewItem}>
				<Dashicon icon='plus' />
				{sprintf(__('Add New %s', 'audio-player-block'), itemLabel)}
			</Button>
		</div>
	</>
};
export default ItemsPanel;

const ItemAction = ({ items, index, duplicateItem, removeItem }) => <PanelRow className='itemAction mt20 mb15'>
	<Button className='duplicateItem' label={__('Duplicate', 'audio-player-block')} onClick={e => duplicateItem(e, index)}>
		{copyIcon}{__('Duplicate', 'audio-player-block')}
	</Button>

	{1 < items?.length && <Button className='removeItem' label={__('Remove', 'audio-player-block')} onClick={e => removeItem(e, index)}>
		<Dashicon icon='no' />
		{__('Remove', 'audio-player-block')}
	</Button>}
</PanelRow>