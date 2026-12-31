import { StrictMode, useEffect } from 'react';
import { render } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SpaceProvider, useSpaceClient } from '@/index';
import { MockSpaceEvents, waitUntil } from './utils/space/mockSpace';

it('keeps one working pricing subscription across StrictMode effect replay and closes it on unmount', async () => {
  const server = new MockSpaceEvents('demo');
  await server.start();
  const activated = vi.fn();
  function Subscriber() {
    const client = useSpaceClient();
    useEffect(() => {
      client.on('pricing_activated', activated);
      return () => client.off('pricing_activated', activated);
    }, [client]);
    return null;
  }

  const channel = server.io.of('/pricings');
  const view = render(
    <StrictMode>
      <SpaceProvider config={{ url: server.url, apiKey: 'demo', allowConnectionWithSpace: true }}>
        <Subscriber />
      </SpaceProvider>
    </StrictMode>,
  );
  try {
    await waitUntil(() => channel.sockets.size === 1);
    for (const code of ['PRICING_ACTIVATED', 'PRICING_ACTIVED']) {
      channel.emit('message', { code, eventId: 'release', details: { serviceName: 'tomatometer' } });
    }
    await waitUntil(() => activated.mock.calls.length > 0);
    expect(activated).toHaveBeenCalledTimes(1);
    view.unmount();
    await waitUntil(() => channel.sockets.size === 0);
  } finally {
    view.unmount();
    await server.stop();
  }
});
