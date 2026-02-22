/********************************
 * カスタム例外ファイル
 *******************************/

// リソースが見つからないとき
export class NotFoundError extends Error {
  constructor(resource: string = 'Resource') {
    super(`${resource} not found`)  
    this.name = 'NotFoundError'
  }
}


/*************************************************
 * メモ
 * 
 * super(): 親(Error)クラスのConstructer()を呼び出す。
/*************************************************/