import { __ } from '@wordpress/i18n';
import { Notice, PanelBody } from '@wordpress/components';

import { updateData } from '../../../../../bpl-tools/utils/functions';
import Dimension from '../../../../../bpl-tools/Components/Dimension/Dimension';
import Background from '../../../../../bpl-tools/Advanced/Background';
import BorderShadow from '../../../../../bpl-tools/Advanced/BorderShadow';
import Responsive from '../../../../../bpl-tools/Advanced/Responsive';

// The four Advanced sections this plugin uses: padding, background, border and shadow, responsive.
// Only these are imported, so the build holds nothing of the other sections (mask, animation, custom CSS).
const AdvancedPanel = ({ advanced, onChange }) => {
	const { dimension = {}, background = {}, borderShadow = {}, responsive = {} } = advanced || {};

	return <>
		<PanelBody>
			<Notice status='info' isDismissible={false}>{__('Leave blank if you don\'t want to use/apply this option.', 'audio-player-block')}</Notice>
		</PanelBody>

		<Dimension dimension={dimension} onChange={val => onChange(updateData(advanced, val, 'dimension'))} enabled={['padding']} />

		<Background background={background} onChange={val => onChange(updateData(advanced, val, 'background'))} enabled={['normal', 'hover']} />

		<BorderShadow borderShadow={borderShadow} onChange={val => onChange(updateData(advanced, val, 'borderShadow'))} enabled={['normal', 'hover', 'border', 'shadow']} />

		<Responsive responsive={responsive} onChange={val => onChange(updateData(advanced, val, 'responsive'))} />
	</>;
};
export default AdvancedPanel;
