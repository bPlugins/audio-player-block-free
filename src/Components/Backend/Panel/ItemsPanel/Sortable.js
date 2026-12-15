import { useState } from 'react';
import { DndContext, closestCenter, PointerSensor, KeyboardSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, sortableKeyboardCoordinates, useSortable, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import './Sortable.scss';
import { closeIcon, copyIcon, gripIcon } from '../../../../utils/icons';

const SortableItem = ({ sortIndex: index, removeItem, duplicateItem, ItemSettings, active, setActive, ...props }) => {
	const { attributes, arrKey } = props;
	const items = attributes[arrKey];
	const { setNodeRef, setActivatorNodeRef, listeners, attributes: dragAttributes, transform, transition, isDragging } = useSortable({ id: String(index) });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		position: 'relative',
		zIndex: isDragging ? 2 : undefined,
		opacity: isDragging ? 0.85 : undefined,
		background: isDragging ? '#fff' : undefined
	};

	return <div className='bPlSortablePanelItem' ref={setNodeRef} style={style}>
		<div className='itemsPanelHeader mt10'>
			<div className='gripIcon' ref={setActivatorNodeRef} {...dragAttributes} {...listeners}>{gripIcon}</div>

			<div className='panel-header-title'>
				<p onClick={() => setActive(active === index ? null : index)}>
					{items?.[index]?.title}
				</p>

				<div className='itemAction'>
					<div onClick={e => duplicateItem(e, index)}>{copyIcon}</div>

					{items.length > 1 && <div onClick={e => removeItem(e, index)}>{closeIcon}</div>}
				</div>
			</div>
		</div>

		<div className={`itemsPanelBody ${active === index ? '' : 'hidden'}`}>
			<ItemSettings {...props} index={index} />
		</div>
	</div>
};

const Sortable = (props) => {
	const { attributes, setAttributes, arrKey } = props;
	const items = attributes[arrKey];

	const [active, setActive] = useState(0);

	// Only the grip icon starts a drag; the keyboard can reorder as well.
	const sensors = useSensors(
		useSensor(PointerSensor, { activationConstraint: { distance: 3 } }),
		useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
	);

	const onDragEnd = ({ active: from, over }) => {
		if (!over || from.id === over.id) {
			return;
		}
		setAttributes({ [arrKey]: arrayMove(items, Number(from.id), Number(over.id)) });
	};

	return <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
		<SortableContext items={items.map((__, index) => String(index))} strategy={verticalListSortingStrategy}>
			<div className='bPlItemsPanel'>
				{items.map((__, index) => <SortableItem key={index} sortIndex={index} {...props} active={active} setActive={setActive} />)}
			</div>
		</SortableContext>
	</DndContext>
};
export default Sortable;
