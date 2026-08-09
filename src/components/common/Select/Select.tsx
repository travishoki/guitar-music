import React, { useState } from 'react';

import Control from '../Control/Control';
import Modal from '../Modal/Modal';

// A labelled selector rendered as a single button: the label sits above the
// current value (a pill), and clicking anywhere on the control opens a modal with
// the options stacked in a column. Pass `colors` (option -> colour) to show a
// coloured dot beside each matching option (e.g. difficulty), or `icons`
// (option -> node) to show an icon beside each (e.g. mode, theme).
//
// Open state is internal by default; pass `open` + `onOpenChange` to control it
// from outside (e.g. so a song row's difficulty bar can open the filter modal).
const Select = ({
	colors,
	currentOption,
	icons,
	label,
	list,
	onClick,
	onOpenChange,
	open,
	title,
}: SelectTypes) => {
	const [internalOpen, setInternalOpen] = useState(false);
	const isOpen = open ?? internalOpen;

	const setOpen = (next: boolean) => {
		onOpenChange?.(next);
		if (open === undefined) setInternalOpen(next);
	};

	const handleSelect = (option: string) => {
		onClick(option);
		setOpen(false);
	};

	return (
		<>
			<button className="select" onClick={() => setOpen(true)} type="button">
				<span className="select__label">{label}</span>

				<span className="select__value control">
					{colors?.[currentOption] && (
						<span
							className="select__dot"
							style={{ backgroundColor: colors[currentOption] }}
						/>
					)}
					{icons?.[currentOption] && (
						<span className="select__icon">{icons[currentOption]}</span>
					)}
					{currentOption}
				</span>
			</button>

			{isOpen && (
				<Modal onClose={() => setOpen(false)} title={title}>
					<div className="modal-options">
						{list.map((option) => (
							<Control
								active={option === currentOption}
								key={option}
								onClick={() => handleSelect(option)}
							>
								{colors?.[option] && (
									<span
										className="select__dot"
										style={{ backgroundColor: colors[option] }}
									/>
								)}
								{icons?.[option] && (
									<span className="select__icon">{icons[option]}</span>
								)}
								{option}
							</Control>
						))}
					</div>
				</Modal>
			)}
		</>
	);
};

type SelectTypes = {
	colors?: { [option: string]: string };
	currentOption: string;
	icons?: { [option: string]: React.ReactNode };
	label: string;
	list: string[];
	onClick: (option: string) => void;
	onOpenChange?: (open: boolean) => void;
	open?: boolean;
	title: string;
};

export default Select;
