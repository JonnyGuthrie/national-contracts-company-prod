export default async function handler(
    req: any,
    res: any
) {
    // 1. Accept POST requests only
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    // 2. Read environment variable
    const webhookUrl = process.env.N8N_WEBHOOK_URL;

    // Log receipt (minimal)
    console.log('enquiry received');
    console.log('N8N_WEBHOOK_URL present:', !!webhookUrl);

    // 3. Handle missing env var
    if (!webhookUrl) {
        console.error('N8N_WEBHOOK_URL is missing');
        return res.status(500).json({
            ok: false,
            error: 'Server configuration error'
        });
    }

    try {
        // 4. Forward to n8n
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(req.body),
        });

        console.log('n8n response status:', response.status);

        // 5. Return fast response to browser
        if (response.ok) {
            return res.status(200).json({ ok: true });
        } else {
            const text = await response.text();
            return res.status(500).json({
                ok: false,
                error: 'Failed to forward to n8n',
                detail: text
            });
        }

    } catch (error) {
        console.error('Error forwarding to n8n:', error);
        return res.status(500).json({
            ok: false,
            error: 'Internal Server Error',
            detail: error instanceof Error ? error.message : String(error)
        });
    }
}
