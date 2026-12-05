/**
 * Utilities// Utils exports
 */
export * from "./ansi";
export * from "./s3-fetcher";
export * from "./pattern-matching";

export interface TableColumn {
	key: string;
	header: string;
	width?: number;
	align?: "left" | "right";
	truncate?: boolean;
}

export class TableFormatter {
	private columns: TableColumn[] = [];
	private rows: Record<string, string>[] = [];

	constructor(private options: { useColors?: boolean } = {}) {}

	addColumn(column: TableColumn): this {
		this.columns.push(column);
		return this;
	}

	addRow(row: Record<string, string>): this {
		this.rows.push(row);
		return this;
	}

	render(): string {
		if (this.columns.length === 0) return "";
		const widths = this.columns.map((col) => {
			const cellWidths = this.rows.map((r) => Bun.stringWidth(r[col.key] ?? ""));
			return col.width ?? Math.max(Bun.stringWidth(col.header), ...cellWidths, 0);
		});
		const formatCell = (value: string, col: TableColumn, width: number): string => {
			const v =
				col.truncate && Bun.stringWidth(value) > width
					? value.slice(0, Math.max(width - 1, 0)) + "…"
					: value;
			const padding = " ".repeat(Math.max(width - Bun.stringWidth(v), 0));
			return col.align === "right" ? padding + v : v + padding;
		};
		const header = this.columns
			.map((col, i) => formatCell(col.header, col, widths[i] ?? 0))
			.join(" | ");
		const separator = "-".repeat(header.length);
		const body = this.rows
			.map((row) =>
				this.columns
					.map((col, i) => formatCell(row[col.key] ?? "", col, widths[i] ?? 0))
					.join(" | "),
			)
			.join("\n");
		const rendered = [header, separator, body].filter(Boolean).join("\n");
		return this.options.useColors ? `\x1b[1m${rendered}\x1b[0m` : rendered;
	}

	static format(data: any[]): string {
		return data.map((row) => row.join(" | ")).join("\n");
	}
}
