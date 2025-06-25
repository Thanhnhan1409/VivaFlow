import { IonAvatar, IonButton, IonIcon, IonLabel, IonContent, IonModal, IonItem, IonThumbnail, IonTextarea, IonItemSliding, IonItemOptions, IonItemOption } from '@ionic/react'
import { addOutline, closeOutline, imagesOutline, musicalNotesOutline } from 'ionicons/icons'
import { UserDefault, PlayListDefault } from '@/assets'
import LibraryCard from '@/components/play-list/LibraryCard'
import ArtistCard from '@/components/artist/ArtistCard'
import { useEffect, useRef, useState } from 'react'
import './styles.scss'
import { Playlist } from '@/entities'
import { createPlaylist, deletePlayList, getMyPlaylists } from '@/api'
import { useFollowedArtistStore } from '@/store/followedArtist.store'
import { uploadToCloudinary } from '@/utils/upload'
import { useAuthStore } from '@/store/auth.store'
import { useLoadingCommonStore } from '@/store/loading.store'

function LibraryPage() {
  
  const modal = useRef<HTMLIonModalElement>(null);

  const [coverImage, setCoverImage] = useState<File | undefined>();
  const [playlistName, setPlaylistName] = useState("")
  const [playlistDescription, setPlaylistDescription] = useState("")
  const fileInput = useRef<HTMLInputElement>(null);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);

  const { artists } = useFollowedArtistStore();
  const { authUser } = useAuthStore();
  const { setIsLoading } = useLoadingCommonStore();

  const getPlaylistsData = async () => {
    try {
      setIsLoading(true);
      const [playListsRes, ] = await Promise.all([
        getMyPlaylists()
      ]) 
      setPlaylists(playListsRes);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  const openModal = () => {
    modal.current?.present();
  }

  const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCoverImage(e.target.files?.[0]);
  }

  const handleCreate = async () => {
    try {
      setIsLoading(true);
      let uploadRes;
      if (coverImage)
        uploadRes = await uploadToCloudinary(coverImage);
      await createPlaylist({
        playListName: playlistName,
        description: playlistDescription,
        coverImageUrl: uploadRes?.url || ''
      });
      getPlaylistsData();
      modal.current?.dismiss();
    } catch (error) {
      console.log('Error creating playlist:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleDeletePlayList = async (playlistId: number) => {
    try {
      setIsLoading(true);
      const res = await deletePlayList(playlistId);
      console.log('Delete playlist response:', res);
      getPlaylistsData();
    } catch (error) {
      console.error('Error deleting playlist:', error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getPlaylistsData();
  }, []);
  return (
    <div className="container bg-image h-full overflow-y-auto library-container">
      <div className="bg-image flex items-center justify-between fixed inset-x-0 top-0 p-4 pt-16 shadow-xl z-10">
        <div className="flex items-center gap-2">
          <IonAvatar class="w-[36px] h-[36px]">
            <img src={authUser.avatarImageUrl || UserDefault} alt="user" className="object-cover" />
          </IonAvatar>
          <IonLabel class="text-xl bold">Your library</IonLabel>
        </div>
        <div className="flex items-center gap-2">
          <IonButton id="open-modal" fill="clear">
            <IonIcon className="text-2xl" icon={addOutline} />
          </IonButton>
        </div>
      </div>
      <div className="mt-[146px]">
        <div className="mt-2">
          <IonLabel className="text-lg font-semibold">Playlists</IonLabel>
          <div className="flex flex-col gap-3 mt-4">
              {
                playlists.length ? playlists?.map((item) => (
                <IonItemSliding key={item.id}>
                  <IonItem>
                    <LibraryCard
                      id={item.id}
                      title={item.name}
                      subTitle={item.description || ''}
                      imgUrl={item.coverImageUrl || PlayListDefault}
                    />
                  </IonItem>
                  <IonItemOptions>
                    <IonItemOption onClick={() => handleDeletePlayList(item.id)} color="danger">Delete</IonItemOption>
                  </IonItemOptions>
                </IonItemSliding>
                )) : (
                  <IonButton shape="round" className="my-6" onClick={openModal}>Create a playlist</IonButton>
                )
              }
            
          </div>
        </div>
        <div className="my-2">
          <IonLabel className="text-lg font-semibold">Artists</IonLabel>
          <div className="flex flex-col gap-2 mt-4">
            {
              artists?.length === 0 ? <div className="text-center text-gray-500">No artists found</div>
              : artists?.map((artist) => (
                <ArtistCard key={artist.id} artist={artist}/>
              ))
            }
          </div>
        </div>
      </div>
      <IonModal ref={modal} trigger="open-modal">
        <IonContent>
          <div className="bg-image flex flex-col items-center justify-center min-h-full p-6 pt-16">
              {/* Header */}
              <div className="text-center mb-8">
                <IonIcon icon={musicalNotesOutline} className="text-4xl mb-2 text-white" />
                <IonLabel className="text-2xl font-bold block text-white">Create Your Playlist</IonLabel>
                <p className="text-white/80 mt-2">Give your music collection a personal touch</p>
              </div>

              {/* Cover Image Section */}
              <div className="mb-6">
                <IonLabel className="text-lg font-semibold block mb-3 text-white">Playlist Cover</IonLabel>
                <div
                  className="w-32 h-32 rounded-lg border-2 border-dashed border-white/50 flex items-center justify-center cursor-pointer hover:border-white transition-colors bg-white/10 backdrop-blur-sm"
                  onClick={() =>fileInput?.current?.click()}
                >
                  <input
                    ref={fileInput}
                    hidden
                    type="file"
                    accept="image/*"
                    onChange={onSelectFile}
                    onClick={() => {
                      console.log('onClick');
                    }}
                  />
                  {coverImage ? (
                    <IonThumbnail className="w-full h-full">
                      {/* <IonImg src={coverImage} alt="Playlist cover" className="rounded-lg object-cover" /> */}
                      <img
                        src={
                          coverImage ? URL.createObjectURL(coverImage) 
                          : ''
                        }
                        alt="user"
                        className="w-[120px] h-[120px] object-cover"
                      />
                    </IonThumbnail>
                  ) : (
                    <div className="text-center">
                      <IonIcon icon={imagesOutline} className="text-3xl mb-1" />
                      <p className="text-sm">Add Cover</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Form Fields */}
              <div className="w-full max-w-sm space-y-4">
                {/* Playlist Name */}
                <div>
                  <IonLabel className="text-lg font-semibold block mb-2 text-white">Playlist Name *</IonLabel>
                  <IonItem className="rounded-lg bg-white/10 backdrop-blur-sm border-0">
                    <IonTextarea
                      value={playlistName}
                      onIonChange={(e) => setPlaylistName(e.detail.value!)}
                      placeholder="Your name Playlist"
                      rows={1}
                      maxlength={50}
                      className="text-[red]"
                    />
                  </IonItem>
                  <p className="text-xs text-white/60 mt-1">{playlistName.length}/50 characters</p>
                </div>

                {/* Playlist Description */}
                <div>
                  <IonLabel className="text-lg font-semibold block mb-2 text-white">Description</IonLabel>
                  <IonItem className="rounded-lg bg-white/10 backdrop-blur-sm border-0">
                    <IonTextarea
                      value={playlistDescription}
                      onIonChange={(e) => setPlaylistDescription(e.detail.value!)}
                      placeholder="Describe your playlist..."
                      rows={3}
                      maxlength={200}
                      className="text-white placeholder:text-red/60"
                    />
                  </IonItem>
                  <p className="text-xs text-white/60 mt-1">{playlistDescription.length}/200 characters</p>
                </div>
              </div>

              {/* Create Button */}
              <IonButton
                className="w-full max-w-sm mt-8"
                onClick={handleCreate}
                shape="round"
                size="large"
                disabled={!playlistName.trim()}
              >
                <strong>Create Playlist</strong>
              </IonButton>
            </div>
          <IonIcon icon={closeOutline} className="absolute text-white top-14 right-4 text-2xl" onClick={() => modal.current?.dismiss()} />
        </IonContent>
      </IonModal>
    </div>
  )
}

export default LibraryPage
