import { Button } from '@/components/ui/button';
import { useFormSubmitting } from '@/components/form-elements/use-form-submitting';
import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

export function SubmitButton({
	className,
	children,
	pendingText,
}: {
	className?: string;
	children: ReactNode;
	/** Shown in place of the children while the button's form submits */
	pendingText: string;
}) {
	const { ref, isFormSubmitting } = useFormSubmitting();

	return (
		<Button
			ref={ref}
			type="submit"
			disabled={isFormSubmitting}
			className={cn(
				'inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-primary-foreground hover:bg-secondary/90 shadow-sm h-8 text-sm rounded-md px-4',
				className
			)}
		>
			{isFormSubmitting ? pendingText : children}
		</Button>
	);
}
