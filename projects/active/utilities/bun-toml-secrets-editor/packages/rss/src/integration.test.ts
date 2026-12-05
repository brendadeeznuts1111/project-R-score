import { expect, test } from "bun:test";
import { SecurityError } from "@bun-toml/core";
import { RSSFeedMonitor } from "./rss-feed-monitor";
import { RSSFetcher } from "./rss-fetcher";

test("RSS Fetcher blocks internal IPs", async () => {
	const fetcher = new RSSFetcher();
	let error: unknown;
	try {
		await fetcher.fetch("http://192.168.1.1/feed");
	} catch (e) {
		error = e;
	}
	expect(error).toBeInstanceOf(SecurityError);
});

test("RSS Monitor lifecycle", () => {
	const monitor = new RSSFeedMonitor({
		maxFeeds: 5,
		maxItemsPerFeed: 10,
		defaultInterval: 30,
		userAgent: "test",
	});

	const id = monitor.addFeed("https://example.com/rss", { title: "Test" });
	expect(id).toBeTruthy();
	expect(monitor.getAllFeeds().length).toBe(1);

	monitor.removeFeed(id);
	expect(monitor.getAllFeeds().length).toBe(0);
});
