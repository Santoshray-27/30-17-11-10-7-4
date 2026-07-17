import { useState } from 'react';

const EyeIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
		<circle cx="12" cy="12" r="3" />
	</svg>
);

const EyeOffIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12a21.77 21.77 0 0 1 5.06-5.94" />
		<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.17 3.4" />
		<path d="m1 1 22 22" />
		<path d="M14.12 14.12A3 3 0 1 1 9.88 9.88" />
	</svg>
);

const PasswordInput = ({
	id,
	label,
	value,
	onChange,
	placeholder = '••••••••',
	inputClassName = '',
	labelClassName = '',
}) => {
	const [visible, setVisible] = useState(false);

	return (
		<div className="flex flex-col gap-2 group">
			<label className={labelClassName} htmlFor={id}>
				{label}
			</label>

			<div className="relative">
				<input
					id={id}
					type={visible ? 'text' : 'password'}
					placeholder={placeholder}
					value={value}
					onChange={onChange}
					required
					className={`${inputClassName} pr-12`}
				/>

				<button
					type="button"
					onClick={() => setVisible((current) => !current)}
					aria-label={visible ? 'Hide password' : 'Show password'}
					aria-pressed={visible}
					className="absolute inset-y-0 right-0 flex items-center justify-center px-3 text-text-muted hover:text-text-primary transition-colors duration-200 focus:outline-none focus:text-text-primary"
				>
					{visible ? <EyeOffIcon /> : <EyeIcon />}
				</button>
			</div>
		</div>
	);
};

export default PasswordInput;
