import React, { useState, useEffect } from 'react'
import Title from '../../components/Maid/Title'
import { assets } from '../../assets/assets'
import { supabase } from '../../supabase-client'


const Portfolio = () => {
  // I must make use of a db to connect options and they can set the price
  const [state, setState] = useState("")
  const [image, setImage] = useState(null)
  const [formError, setFormError] = useState(null)
  const [maid, setMaid] = useState({
    firstName: '',
    lastName: '',
    description: '',
    years_Of_Experience: '',
    phone_num: '',
    email: '',
    address: '',
    id_number: '',


  })
  const [dismaid, setDisMaid] = useState({
    firstName: '',
    lastName: '',
    description: '',
    years_Of_Experience: '',
    phone_num: '',
    email: '',
    address: '',
    id_number: '',


  })


  const UploadMaidDetails = async () => {

    if (!image || !maid || !maid.id_number) {
  console.error("Missing maid or image data");
  return;
}


    const filePath = `maids/${maid.id_number}.jpg`; // or use maid.email for uniqueness Create a file path

    const { data: datai, error: errori } = await supabase.storage
      .from('maid_profiles')
      .upload(filePath, image, {
        contentType: image.type,
      }); // upload the path and then image

    if (errori) {
      console.error('Upload error:', errori.message);
      return;
    } else {
      console.log('Upload success:');

    }

    const { data: publicData } = supabase.storage
    .from('maid_profiles')
    .getPublicUrl(filePath);

    const imageUrl = publicData?.publicUrl; // to have a safe access base


    const { data, error } = await supabase
      .from('Maid Details')
      .insert([{
        "first_name": maid.firstName,
        "last_name": maid.lastName,
        "id_number": maid.id_number,
        "address": maid.address,
        "phone": maid.phone_num,
        "email": maid.email,
        "years_of_experience": parseInt(maid.years_Of_Experience),
        "description": maid.description,
        "image_url": imageUrl,
        // "Rating" is optional—it defaults to 1
      }]);

    if (error) {
      console.error('Insert error:', error.message);
    } else {
      console.log('Insert success:');
    }

  }

  const UpdateMaidDetails = async () => {
    const { data, error } = await supabase
      .from('Maid Details')
      .update({
        "First Name": maid.firstName,
        "Last Name": maid.lastName,
        "Description": maid.description,
        "Years Of Experience": parseInt(maid.years_Of_Experience),
        "Phone": maid.phone_num,
        "Email": maid.email,
        "Address": maid.address
      })
      .eq("ID Number", maid.id_number); // match the correct record

    if (error) {
      console.error('Update failed:', error.message);
    } else {
      console.log('Update successful:', error);
    }
  };

 useEffect(() => {
  const fetchMaid = async () => {
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (userError || !user) {
      console.log("User fetch error:", userError);
      return;
    }

    const email = user.email;
   // console.log("Checking maid record for:", email);

    const { data, error } = await supabase
      .from('Maid Details')
      .select()
      .eq('email', email)
      .maybeSingle();

    if (!data || error || Object.keys(data).length === 0) {
      setState("new");
    } else {
      setState("old");
      setDisMaid({
        firstName: data["first_name"] || '',
        lastName: data["last_name"] || '',
        description: data["description"] || '',
        address: data["address"] || '',
        phone_num: data["phone"] || '',
        email: data["email"] || '',
        id_number: data["id_number"] || '',
        years_Of_Experience: data["years_Of_Experience"] || '',
      });
    }
  };

  fetchMaid();
}, []); // end of useEffect empty array = runs as page loads

  const ActUp = async () => {
    if (state === "new") {
      UploadMaidDetails();
    } else {
      UpdateMaidDetails();
    }
  }

  const onSubmitHanlder = async (e) => {
    e.preventDefault();


    if (!maid) {
      setFormError("Please Fill in all of the fields")
      return
    }

  }

  return (
    <div className='px-4 py-10 md:px-10 flex-1'>
      <Title title='Create Your Profile' subtitle='Fill in or update your details on your profile' />

      <form onSubmit={onSubmitHanlder}
        className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'>
        {/* Maid Image */}
        <div className=' items-center gap-2 w-full'>
          <label htmlFor="maid-image">
            <img src={image ? URL.createObjectURL(image) : assets.upload_icon} alt="" className='h-full w-full rounded-fit cursor-pointer' />
            <input type="file" id='maid-image' accept='image/*' hidden onChange={(e) => setImage(e.target.files[0])} />
          </label>
          <p className='text-lg mt-5 text-gray-500'>Upload a recent picture of yourself</p>
        </div>
        {/* Full Name */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='flex flex-col w-full'>
            <label>First Name</label>
            <input type="text" placeholder={state === "old" ? dismaid.firstName : "John"} required value={maid.firstName} onChange={(e) => setMaid({ ...maid, firstName: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' />
          </div>

          <div className='flex flex-col w-full'>
            <label>Last Name</label>
            <input type="text" placeholder={state === "old" ? dismaid.lastName : ""} required value={maid.lastName} onChange={(e) => setMaid({ ...maid, lastName: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' />
          </div>

          <div className='flex flex-col w-full'>
            <label>ID Number</label>
            <input type="text" placeholder={state === "old" ? dismaid.id_number : ""} maxLength={13} minLength={13} required value={maid.id_number} onChange={(e) => setMaid({ ...maid, id_number: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' />
          </div>

          <div className='flex flex-col w-full'>
            <label>Address</label>
            <input type="text" placeholder={state === "old" ? dismaid.address : ""} required value={maid.address} onChange={(e) => setMaid({ ...maid, address: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' />
          </div>
        </div>

        {/* Phone, Email, Years Of Experience */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
          <div className='flex flex-col w-full'>
            <label>Phone</label>
            <input type="tel" placeholder={state === "old" ? dismaid.phone_num : ""} required max={10} pattern="[0-9]{3}[0-9]{3}[0-9]{4}"
              value={maid.phone_num} onChange={(e) => setMaid({ ...maid, phone_num: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' />
          </div>

          <div className='flex flex-col w-full'>
            <label>Email</label>
            <input type="email" placeholder={state === "old" ? dismaid.email : ""} required value={maid.email} onChange={(e) => setMaid({ ...maid, email: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' />
          </div>

          <div className='flex flex-col w-full'>
            <label>Years Of Experience</label>
            <input type="number" placeholder={state === "old" ? dismaid.years_Of_Experience : ""} required value={maid.years_Of_Experience} onChange={(e) => setMaid({ ...maid, years_Of_Experience: e.target.value })}
              min={1} max={35} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' />
          </div>
        </div>

        <label htmlFor="message" className="font-medium mt-2">Description</label>
        <textarea rows="4" className="w-full mt-0.5 p-2 bg-transparent border border-slate-300 rounded-lg resize-none outline-none focus:ring-2 focus-within:ring-indigo-400 transition-all" placeholder={state === "old" ? dismaid.description : ""} required value={maid.description} onChange={(e) => setMaid({ ...maid, description: e.target.value })}></textarea>

        <button onClick={ActUp}
          className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer'>
          {state === "new" ? "Upload info" : "Update info"}
        </button>
        {formError && <p className='error'>{formError}</p>}
      </form>
    </div>
  )
}

export default Portfolio
