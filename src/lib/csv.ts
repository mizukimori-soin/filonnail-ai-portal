import Papa from 'papaparse'

const MAX_ROWS = 500

/**
 * CSVファイルをパースしてテキスト化する
 */
export async function parseCsvFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0 && results.data.length === 0) {
          reject(new Error('CSVの解析に失敗しました'))
          return
        }

        const data = results.data as Record<string, string>[]

        // 最大500行にサンプリング
        const sampled = sampleRows(data, MAX_ROWS)

        // テキスト化
        const headers = results.meta.fields ?? Object.keys(data[0] ?? {})
        const rows = sampled.map((row) =>
          headers.map((h) => row[h] ?? '').join(',')
        )

        const csvText = [headers.join(','), ...rows].join('\n')
        resolve(csvText)
      },
      error: (error) => {
        reject(new Error(`CSV読み込みエラー: ${error.message}`))
      },
    })
  })
}

/**
 * 行数が多い場合、先頭・末尾から均等抽出してサンプリング
 */
function sampleRows<T>(data: T[], maxRows: number): T[] {
  if (data.length <= maxRows) return data

  const half = Math.floor(maxRows / 2)
  const head = data.slice(0, half)
  const tail = data.slice(data.length - half)
  return [...head, ...tail]
}
