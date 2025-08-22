import React, { useEffect, useRef } from 'react';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useParams } from 'react-router-dom';
import { App_ID, SERVER_SECRET } from './Constants';

const VideoPage = () => {
  const { id } = useParams();
  const roomID = id;
  const myMeetingDiv = useRef(null);
  const zpRef = useRef(null);

  useEffect(() => {
    const initMeeting = async () => {
      const appID = App_ID;
      const serverSecret = SERVER_SECRET;
      const userID = generateRandomID(5);
      const userName = "Guest_" + generateRandomID(3);

      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        roomID,
        userID,
        userName
      );

      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zpRef.current = zp;

      zp.joinRoom({
        container: myMeetingDiv.current,
        sharedLinks: [
          {
            name: 'Personal link',
            url: `${window.location.origin}/room/${roomID}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.GroupCall,
        },
      });
    };

    initMeeting();

    return () => {
      if (zpRef.current) {
        try {
          zpRef.current.destroy();  
        } catch (e) {
          console.warn("Zego cleanup error:", e);
        }
      }
    };
  }, [roomID]);

  return <div ref={myMeetingDiv} style={{ width: '100vw', height: '100vh' }} />;
};

function generateRandomID(length) {
  return Math.random().toString(36).substring(2, 2 + length);
}

export default VideoPage;
