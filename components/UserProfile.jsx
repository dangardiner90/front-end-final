// This component displays a basic user profile including a name, image and short bio
// As instructed I've included the prop types validation as an import in order to ensure each are entered in accordance with the data type
// In this case, they're all strings

import PropTypes from "prop-types";

const UserProfile = ({ name, image, bio }) => {
  return (
    <div>
      <h1 className="text-2xl text-black font-bold mb-6">User Profile: {name}</h1>

      <div className="bg-white p-8 mb-6 w-72 text-left text-black">
        <img
          src={image}
          alt={name}
          className="w-30 h-30 mx-auto mb-4"
        />
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-black mt-2">{bio}</p>
      </div>
    </div>
  );
};

UserProfile.propTypes = {
  name: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  bio: PropTypes.string.isRequired,
};

export default UserProfile;
