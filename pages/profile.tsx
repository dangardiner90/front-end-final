import UserProfile from "@/components/UserProfile";

export default function Profile() {
  return (
    <div>
      <UserProfile
        name="Luke Skywalker"
        image="https://static.tvtropes.org/pmwiki/pub/images/luke_the_hero_small.png"
        bio="A Jedi Knight learning the ways of the Force."
      />
      <UserProfile
        name="Darth Vader"
        image="https://static.tvtropes.org/pmwiki/pub/images/darth_vader_sw.png"
        bio="A sith lord that terrorizes the people of the galaxy"/>
    </div>
  );
}
