export const repository = "https://github.com/matthacksteiner/pairlist";
export const releases = repository + "/releases";

// Read once per build. If GitHub is unreachable, links lead to the release page and the details are left out.
async function latest() {
	try {
		const response = await fetch("https://api.github.com/repos/matthacksteiner/pairlist/releases/latest", {
			headers: { Accept: "application/vnd.github+json" },
			signal: AbortSignal.timeout(4000),
		});
		if (!response.ok) return;
		const { published_at, assets } = await response.json();
		const apk = assets.find(({ name }: { name: string }) => name.endsWith(".apk"));
		if (!apk) return;
		return {
			date: new Date(published_at),
			url: apk.browser_download_url as string,
			megabytes: apk.size / 1e6,
		};
	} catch {
		return;
	}
}

export const release = await latest();
export const apk = release?.url ?? releases;
