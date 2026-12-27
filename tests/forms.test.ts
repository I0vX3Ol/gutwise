import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EMAIL_RE, escapeHtml, isFormPost, sanitize } from '../shared/form-utils.ts';

test('text from a visitor cannot become HTML or a mail header', () => {
	assert.equal(escapeHtml(`<img src=x onerror="a('b')">&`), '&lt;img src=x onerror=&quot;a(&#39;b&#39;)&quot;&gt;&amp;');
	assert.equal(sanitize(' Hi\r\nBcc: x@y.zz\u0000\tthere '), 'Hi\nBcc: x@y.zz\tthere');
});

test('an address needs a name, one @ and a domain', () => {
	for (const good of ['a@b.co', 'first.last+tag@mail.example.org']) assert.match(good, EMAIL_RE);
	for (const bad of ['', 'a@b', 'a b@c.de', 'a@@b.co', '@b.co', 'a@b.c']) assert.doesNotMatch(bad, EMAIL_RE);
});

test('only a form post is accepted', () => {
	const post = (type: string) => new Request('https://example.org', { method: 'POST', body: 'a=1', headers: { 'content-type': type } });
	assert.equal(isFormPost(post('application/x-www-form-urlencoded')), true);
	assert.equal(isFormPost(post('application/json')), false);
});
