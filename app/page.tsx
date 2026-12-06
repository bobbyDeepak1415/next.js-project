import Card from '@/components/Card'
import someAction from '@/app/actions/someAction'

const page = () => {
  return (
    <div>
      Hello
      <Card title="Coffee" price="400"/>
      <Card title="Milk" price="300"/>
                  <button className='bg-gray-600' onClick={someAction}>Click some action</button>
      
    </div>
  )
}

export default page
