import { useState } from 'react';

export default function CreatorForm({ initialData = {}, onSubmit, submitLabel = 'Save' }) {
const [name, setName] = useState(initialData.name || '');
const [url, setUrl] = useState(initialData.url || '');
const [description, setDescription] = useState(initialData.description || '');
const [imageURL, setImageURL] = useState(initialData.imageURL || '');
const [submitting, setSubmitting] = useState(false);
const [error, setError] = useState(null);

async function handleSubmit(e) {
e.preventDefault();
setSubmitting(true);
setError(null);
try {
await onSubmit({ name, url, description, imageURL: imageURL || null });
} catch (err) {
setError(err.message || 'Something went wrong');
} finally {
setSubmitting(false);
}
}

return (
<form onSubmit={handleSubmit}>
{error && <p role="alert" style={{color: 'crimson'}}>{error}</p>}
<label>
Name
<input
type="text"
value={name}
onChange={(e) => setName(e.target.value)}
placeholder="Creator name"
required
/>
</label>

<label>
URL
<input
type="url"
value={url}
onChange={(e) => setUrl(e.target.value)}
placeholder="https://..."
required
pattern="https?://.+"
title="Must start with http:// or https://"
/>
</label>

<label>
Description
<textarea
value={description}
onChange={(e) => setDescription(e.target.value)}
placeholder="What do they make? Why follow them?"
rows={4}
required
/>
</label>

</form>
);
}