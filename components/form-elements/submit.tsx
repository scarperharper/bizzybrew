import { Button } from '../ui/button';
import { useFormSubmitting } from './use-form-submitting';

export const SubmitButton = ({
	name = 'submit',
	value = 'submit',
	submitText = 'Save',
	submittingText = 'Saving...',
}: {
	name?: string;
	value?: string;
	submitText?: string;
	submittingText?: string;
}) => {
	const { ref, isFormSubmitting, isThisButton } = useFormSubmitting(
		name,
		value,
	);

	return (
		<Button
			ref={ref}
			type="submit"
			name={name}
			value={value}
			disabled={isFormSubmitting}
			className={isFormSubmitting ? 'disabled-btn' : 'btn'}
		>
			{isThisButton ? submittingText : submitText}
		</Button>
	);
};
