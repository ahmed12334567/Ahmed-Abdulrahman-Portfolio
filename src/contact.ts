const initializedForms = new WeakSet<HTMLFormElement>();
const DIRECT_EMAIL = 'ahmedqabdulrahman123@gmail.com';
const RATE_LIMIT_MS = 30000;
const fieldNames = ['name', 'email', 'message'] as const;
type FieldName = (typeof fieldNames)[number];
type ContactField = HTMLInputElement | HTMLTextAreaElement;
/** Keep the existing EmailJS integration, with honest, accessible feedback. */
export function initContactForm(): void {
    const form = document.querySelector<HTMLFormElement>('#contact-form');
    const button = form?.querySelector<HTMLButtonElement>('#submit-btn');
    const status = form?.querySelector<HTMLElement>('#form-status');
    if (!form || !button || initializedForms.has(form))
        return;
    const fields = Object.fromEntries(fieldNames.map((name) => [name, form.querySelector<ContactField>(`#${name}`)])) as Record<FieldName, ContactField | null>;
    if (fieldNames.some((name) => !fields[name]))
        return;
    initializedForms.add(form);
    form.noValidate = true;
    let sending = false;
    let lastSuccessAt = 0;
    const buttonMarkup = button.innerHTML;
    if (status) {
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        status.setAttribute('aria-atomic', 'true');
    }
    function showStatus(message = '', kind: 'error' | 'success' = 'error'): void {
        if (!status)
            return;
        status.textContent = message;
        status.hidden = !message;
        status.classList.remove('status-error', 'status-success');
        if (message)
            status.classList.add(`status-${kind}`);
    }
    function fieldError(name: FieldName, message = ''): void {
        const field = fields[name];
        const error = form!.querySelector<HTMLElement>(`#error-${name}`);
        field?.setAttribute('aria-invalid', String(Boolean(message)));
        field?.classList.toggle('invalid', Boolean(message));
        if (error) {
            error.textContent = message;
            field?.setAttribute('aria-describedby', error.id);
        }
    }
    fieldNames.forEach((name) => {
        fields[name]!.addEventListener('input', () => {
            fieldError(name);
            if (!sending)
                showStatus();
        });
    });
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (sending)
            return;
        if (form.querySelector<HTMLInputElement>('#website')?.value.trim())
            return;
        showStatus();
        const values = {
            name: fields.name!.value.trim(),
            email: fields.email!.value.trim(),
            message: fields.message!.value.trim(),
        };
        const errors: Record<FieldName, string> = {
            name: values.name.length < 2
                ? 'Please enter your name (at least 2 characters).'
                : values.name.length > 100 ? 'Please use 100 characters or fewer.' : '',
            email: values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
                ? 'Please enter a valid email address.' : '',
            message: values.message.length < 10
                ? 'Please enter a message of at least 10 characters.'
                : values.message.length > 5000 ? 'Please use 5,000 characters or fewer.' : '',
        };
        fieldNames.forEach((name) => fieldError(name, errors[name]));
        const firstInvalid = fieldNames.find((name) => errors[name]);
        if (firstInvalid) {
            fields[firstInvalid]!.focus();
            return;
        }
        const remaining = RATE_LIMIT_MS - (Date.now() - lastSuccessAt);
        if (remaining > 0) {
            showStatus(`Please wait ${Math.ceil(remaining / 1000)} seconds before sending another message.`);
            return;
        }
        const serviceId = import.meta.env.VITE_service_27e817g?.trim();
        const templateId = import.meta.env.VITE_template_9stpdwi?.trim();
        const publicKey = import.meta.env.VITE_sFVIWSevJiTAalYxk?.trim();
        if (!serviceId || !templateId || !publicKey) {
            showStatus(`The contact form is not configured yet. Please email ${DIRECT_EMAIL} directly.`);
            return;
        }
        sending = true;
        button.disabled = true;
        button.textContent = 'Sending…';
        form.setAttribute('aria-busy', 'true');
        try {
            const emailjs = await import('@emailjs/browser');
            const response = await emailjs.send(serviceId, templateId, {
                from_name: values.name,
                from_email: values.email,
                message: values.message,
                reply_to: values.email,
            }, { publicKey });
            if (response.status < 200 || response.status >= 300) {
                throw new Error('Email service did not confirm delivery.');
            }
            lastSuccessAt = Date.now();
            form.reset();
            showStatus('Thanks! Your message has been sent. I’ll get back to you soon.', 'success');
        }
        catch {
            showStatus(`Your message could not be sent. Please try again or email ${DIRECT_EMAIL} directly.`);
        }
        finally {
            sending = false;
            button.disabled = false;
            button.innerHTML = buttonMarkup;
            form.setAttribute('aria-busy', 'false');
        }
    });
}
