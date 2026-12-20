import { useState } from 'react';
import { useNavigation } from 'react-router';

/**
 * Tracks whether the form that owns a submit button is currently submitting
 * (or loading after its submission redirected), using react-router's
 * navigation state. Only the button's own form counts: other forms on the
 * page, and plain link navigations, do not.
 *
 * Attach `ref` to the submit button.
 * - `isFormSubmitting`: the button's form is submitting; disable the button.
 * - `isThisButton`: this particular button was the one used to submit, so it
 *   should show the pending label (useful when a form has several buttons,
 *   e.g. "Save" and "Save & add another").
 */
export function useFormSubmitting(name?: string, value?: string) {
	const [button, setButton] = useState<HTMLButtonElement | null>(null);
	const navigation = useNavigation();
	const form = button?.form;

	let isFormSubmitting = false;
	let isThisButton = false;

	if (form && navigation.state !== 'idle' && navigation.formAction) {
		// react-router's <Form> renders its resolved action into the attribute
		const url = new URL(form.action, window.location.href);
		const sameAction =
			url.pathname + url.search === navigation.formAction ||
			url.pathname === navigation.formAction;

		if (sameAction) {
			const formData = navigation.formData;
			const namedButtons = Array.from(
				form.querySelectorAll<HTMLButtonElement>(
					'button[type="submit"][name]',
				),
			);
			// When several forms post to the same action, the clicked
			// button's name/value tells us which one was submitted.
			isFormSubmitting =
				namedButtons.length === 0 ||
				namedButtons.some((b) =>
					formData?.getAll(b.name).includes(b.value),
				);
			isThisButton =
				isFormSubmitting &&
				(!name || formData?.getAll(name).includes(value ?? '') === true);
		}
	}

	return { ref: setButton, isFormSubmitting, isThisButton };
}
