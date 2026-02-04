import React from 'react'
import SignOut from './SignOut'

function Line({ user }) {
  return (
    <div className='line'>     
    <header>
      <p>ログイン中 :{user.displayName}</p>
      <img src={user.photoURL} alt="" />
      <SignOut />
    </header>
    <main>
        <div className="">
            メッセージ一覧エリア
        </div>
        <div className="">
            入力フォームエリア
        </div>
    </main>
    </div>
  )
}

export default Line