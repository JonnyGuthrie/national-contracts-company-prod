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
    // Use local API route that proxies to n8n
    // This keeps the n8n URL secret on the server side
    const endpoint = '/api/enquiry';

    try {
        // Add timestamp to the data
        const payload = {
            ...data,
            timestamp: new Date().toISOString(),
        };

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || `Request failed with status ${response.status}`);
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
