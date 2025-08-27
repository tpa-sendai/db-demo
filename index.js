import { Client } from "pg";

// データベースの接続情報を記載
// この情報は講師よりSlackで提供します。
const client = new Client({
  user: "postgres",
  host: "localhost",
  database: "postgres",
  password: "postgres",
  port: 5432,
});

// この関数は書き換えないでください
async function setup() {
  await client.connect();
}

async function main() {
  // ここにSQLを実行するコードを記述
}

// これ以下のコードは書き換えないでください
async function run() {
  try {
    await setup();
  } catch (err) {
    console.error(`接続に失敗しました: ${err}`);
    console.error(err.stack);
    return;
  }

  try {
    await main();
  } catch (err) {
    console.error(`クエリの実行に失敗しました: ${err}`);
    console.error(err.stack);
  } finally {
    await client.end();
  }
}

run();
