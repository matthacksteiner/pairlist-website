import initSqlJs from "sql.js/dist/sql-wasm-browser.js";

// The database interface of the Pairlist server on top of SQLite in WebAssembly, kept in memory.
export async function openDatabase() {
	const SQL = await initSqlJs({ locateFile: () => new URL("sqlite.wasm", import.meta.url).href });
	const db = new SQL.Database();
	db.exec("PRAGMA foreign_keys=ON");
	let inTransaction = false;

	function all(query, ...values) {
		const statement = db.prepare(query);
		try {
			statement.bind(values);
			const rows = [];
			while (statement.step()) rows.push(statement.getAsObject());
			return rows;
		} finally {
			statement.free();
		}
	}

	return {
		exec: (query) => void db.exec(query),
		run(query, ...values) {
			all(query, ...values);
			const changes = db.getRowsModified();
			return { changes, lastInsertRowid: all("SELECT last_insert_rowid() id")[0].id };
		},
		one: (query, ...values) => all(query, ...values)[0],
		all,
		transaction(fn) {
			if (inTransaction) return fn();
			inTransaction = true;
			db.exec("BEGIN");
			try {
				const result = fn();
				db.exec("COMMIT");
				return result;
			} catch (error) {
				db.exec("ROLLBACK");
				throw error;
			} finally {
				inTransaction = false;
			}
		},
	};
}
