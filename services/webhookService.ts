export interface FormSubmissionData {
    fullName: string;
    email: string;
    phone: string;
    enquiry: string;
    timestamp?: string;
}

export interface WebhookResponse {
    success: boolean;
    error?: string;
}

/**
 * Sends form submission data to the configured webhook URL
 * @param data - The form data to send
 * @returns Promise with success status
 */
export async function sendToWebhook(data: FormSubmissionData): Promise<WebhookResponse> {
    const webhookUrl = (import.meta as any).env.VITE_WEBHOOK_URL;

    // If no webhook URL is configured, log warning but don't fail
    if (!webhookUrl) {
        console.warn('No webhook URL configured. Set VITE_WEBHOOK_URL in .env.local');
        return { success: false, error: 'Webhook URL not configured' };
    }

    try {
        // Add timestamp to the data
        const payload = {
            ...data,
            timestamp: new Date().toISOString(),
        };

        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error(`Webhook request failed with status ${response.status}`);
        }

        return { success: true };
    } catch (error) {
        console.error('Webhook error:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error occurred',
        };
    }
}
