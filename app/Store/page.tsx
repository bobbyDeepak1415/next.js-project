

import someAction from '@/app/actions/someAction'

export default function Store(){
    return (
        <div>
            <h2>Store</h2>
            <button onClick={someAction}>Click some action</button>
        </div>
    )
}